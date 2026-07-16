export interface CsvParseResult {
  headers: string[];
  rows: Record<string, string>[];
}

export type ParseStatus = 'idle' | 'parsing' | 'parsed' | 'error';

export interface ColumnMapping {
  crmField: string;
  sourceHeader: string | null;
  confidence: number;
}

export interface DetectedField {
  name: string;
  status: 'detected' | 'uncertain' | 'missing';
  label: string;
}
