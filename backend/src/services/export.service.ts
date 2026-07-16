import fs from 'fs';
import path from 'path';

const LATEST_IMPORT_FILE = path.join(process.cwd(), 'latest_import.json');

function convertToCsv(records: any[]): string {
  const headers = [
    'Created At', 'Name', 'Email', 'Country Code', 'Mobile Without Country Code',
    'Company', 'City', 'State', 'Country', 'Lead Owner', 'CRM Status',
    'CRM Note', 'Data Source', 'Possession Time', 'Description', 'Confidence'
  ];
  const csvRows = [headers.join(',')];

  for (const record of records) {
    const row = [
      record.created_at || '',
      record.name || '',
      record.email || '',
      record.country_code || '',
      record.mobile_without_country_code || record.mobile || record.phone || '',
      record.company || '',
      record.city || '',
      record.state || '',
      record.country || '',
      record.lead_owner || '',
      record.crm_status || 'GOOD_LEAD_FOLLOW_UP',
      record.crm_note || '',
      record.data_source || '',
      record.possession_time || '',
      record.description || '',
      record.confidence !== undefined ? `${record.confidence}%` : '100%',
    ];
    // Map values and escape quotes
    const escapedRow = row.map(val => {
      const stringVal = String(val).replace(/"/g, '""');
      return stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n')
        ? `"${stringVal}"`
        : stringVal;
    });
    csvRows.push(escapedRow.join(','));
  }

  return csvRows.join('\n');
}

export const exportService = {
  getLatestImport() {
    if (fs.existsSync(LATEST_IMPORT_FILE)) {
      const data = fs.readFileSync(LATEST_IMPORT_FILE, 'utf-8');
      return JSON.parse(data);
    }
    return null;
  },

  exportToCsv(): string {
    const importData = this.getLatestImport();
    if (!importData || !importData.extractedRecords) {
      throw new Error('No import data available for export');
    }
    return convertToCsv(importData.extractedRecords);
  },

  exportToJson(): string {
    const importData = this.getLatestImport();
    if (!importData || !importData.extractedRecords) {
      throw new Error('No import data available for export');
    }
    return JSON.stringify(importData.extractedRecords, null, 2);
  }
};
