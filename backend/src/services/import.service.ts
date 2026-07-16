import fs from 'fs';
import path from 'path';
import type { ImportPayload } from '../schemas/import.schema';
import { extractCrmRecords } from './ai/extractor';
import { buildColumnMappings, normalizeRows } from './mapping/mapper';
import { historyService } from './history.service';
import { settingsService } from './settings.service';
import type { SkippedRecord } from '../types/import-result';

const LATEST_IMPORT_FILE = path.join(process.cwd(), 'latest_import.json');

export async function importService(payload: ImportPayload) {
  console.log("Starting importService");
  const startTime = Date.now();

  const mapping = buildColumnMappings(payload.headers);
  const normalizedRows = normalizeRows(payload.headers, payload.rows);
  const rawExtracted = await extractCrmRecords(normalizedRows);

  const totalConfidence = mapping.reduce((acc, m) => acc + (m.confidence || 0), 0);
  const mappingAccuracy = mapping.length > 0 ? Math.round(totalConfidence / mapping.length) : 100;
  
  const settings = settingsService.getSettings();
  const activeProvider = settings.activeProvider;
  let activeModel = '';
  if (activeProvider === 'groq') {
    activeModel = settings.groqModel || 'llama-3.3-70b-versatile';
  } else if (activeProvider === 'ollama') {
    activeModel = settings.ollamaModel || 'llama3';
  } else {
    activeModel = settings.geminiModel || 'gemini-3.5-flash';
  }

  const extractedRecords: any[] = [];
  const skippedRecords: SkippedRecord[] = [];

  for (let i = 0; i < normalizedRows.length; i++) {
    const record = rawExtracted[i];
    
    if (!record) {
      skippedRecords.push({
        row: i + 1,
        reason: 'AI failed to extract record',
        originalData: normalizedRows[i] || {},
      });
      continue;
    }

    const hasEmail = record.email && String(record.email).trim() !== '';
    const hasMobile = record.mobile_without_country_code && String(record.mobile_without_country_code).trim() !== '';

    if (!hasEmail && !hasMobile) {
      skippedRecords.push({
        row: i + 1,
        reason: 'Missing both email and mobile number',
        originalData: normalizedRows[i] || {},
      });
      continue;
    }

    const fields = [
      'created_at', 'name', 'email', 'country_code', 'mobile_without_country_code',
      'company', 'city', 'state', 'country', 'lead_owner', 'crm_status',
      'crm_note', 'data_source', 'possession_time', 'description'
    ];
    const presentFields = fields.filter(f => (record as any)[f] && String((record as any)[f]).trim() !== '');
    const completenessRatio = presentFields.length / fields.length;
    const recordConfidence = Math.min(100, Math.max(50, Math.round(
      mappingAccuracy * 0.5 + 
      (hasEmail ? 20 : 0) + 
      (hasMobile ? 20 : 0) + 
      (completenessRatio * 10)
    )));

    let crmStatus = record.crm_status ? String(record.crm_status).trim() : '';
    const validStatuses = ['GOOD_LEAD_FOLLOW_UP', 'DID_NOT_CONNECT', 'BAD_LEAD', 'SALE_DONE'];
    if (!validStatuses.includes(crmStatus)) {
      crmStatus = 'GOOD_LEAD_FOLLOW_UP'; // fallback standard status
    }

    let dataSource = record.data_source ? String(record.data_source).trim() : '';
    const validSources = ['leads_on_demand', 'meridian_tower', 'eden_park', 'varah_swamy', 'sarjapur_plots'];
    if (!validSources.includes(dataSource)) {
      dataSource = '';
    }

    let createdAt = record.created_at ? String(record.created_at).trim() : '';
    if (!createdAt || isNaN(Date.parse(createdAt))) {
      createdAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
    }

    const annotatedRecord = {
      ...record,
      created_at: createdAt,
      crm_status: crmStatus,
      data_source: dataSource,
      confidence: recordConfidence,
    };

    extractedRecords.push(annotatedRecord);
  }

  const averageConfidence = extractedRecords.length > 0
    ? Math.round(extractedRecords.reduce((acc, r) => acc + r.confidence, 0) / extractedRecords.length)
    : mappingAccuracy;

  const endTime = Date.now();
  const processingTime = parseFloat(((endTime - startTime) / 1000).toFixed(2));

  const result = {
    success: true,
    provider: activeProvider.charAt(0).toUpperCase() + activeProvider.slice(1),
    model: activeModel,
    imported: extractedRecords.length,
    skipped: skippedRecords.length,
    total: normalizedRows.length,
    processingTime,
    averageConfidence,
    extractedRecords,
    skippedRecords,
    received: {
      headers: payload.headers.length,
      rows: payload.rows.length,
    },
    mapping,
    normalizedRows,
    nextStep: 'Import completed successfully',
  };

  try {
    fs.writeFileSync(LATEST_IMPORT_FILE, JSON.stringify(result, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to write latest_import.json:', error);
  }

  historyService.addRecord({
    filename: payload.filename || 'Untitled Import',
    rowCount: payload.rows.length,
    provider: activeProvider,
    mappingAccuracy: averageConfidence,
    status: 'completed',
  });

  return result;
}
