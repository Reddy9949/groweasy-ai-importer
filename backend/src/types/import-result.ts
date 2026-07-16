import type { CRMRecord } from '../services/ai/gemini';

export interface SkippedRecord {
  row: number;
  reason: string;
  originalData: Record<string, string>;
}

export interface ImportResult {
  success: boolean;
  provider: string;
  model: string;
  imported: number;
  skipped: number;
  total: number;
  processingTime: number;
  averageConfidence: number;
  extractedRecords: (CRMRecord & { crm_status: string; confidence: number })[];
  skippedRecords: SkippedRecord[];
  received: {
    headers: number;
    rows: number;
  };
  mapping: any[];
  normalizedRows: any[];
  nextStep: string;
}
