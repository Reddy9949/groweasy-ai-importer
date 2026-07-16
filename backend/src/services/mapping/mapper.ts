import { FIELD_ALIASES, CRM_FIELDS } from './dictionary';
import { calculateConfidence } from './confidence';
import type { ColumnMapping } from './types';

function normalizeHeader(header: string): string {
  return header
    .toLowerCase()
    .replace(/[_\-\s]+/g, '')
    .trim();
}

export function buildColumnMappings(headers: string[]): ColumnMapping[] {
  return CRM_FIELDS.map((crmField) => {
    const aliases = FIELD_ALIASES[crmField] ?? [];

    const matchedHeader = headers.find((header) => {
      const normalizedHeader = normalizeHeader(header);
      return aliases.some((alias) => normalizeHeader(alias) === normalizedHeader);
    });

    if (!matchedHeader) {
      return {
        crmField,
        sourceHeader: null,
        confidence: 0,
      };
    }

    const matchedAlias = aliases.find((alias) => normalizeHeader(alias) === normalizeHeader(matchedHeader)) ?? aliases[0] ?? '';
    return {
      crmField,
      sourceHeader: matchedHeader,
      confidence: calculateConfidence(normalizeHeader(matchedHeader), normalizeHeader(matchedAlias)),
    };
  });
}

export function normalizeRows(headers: string[], rows: Record<string, string>[]) {
  const mappings = buildColumnMappings(headers);

  return rows.map((row) => {
    const normalizedRow: Record<string, string> = {};

    mappings.forEach((mapping) => {
      if (!mapping.sourceHeader) return;
      const value = row[mapping.sourceHeader];
      if (value !== undefined) {
        normalizedRow[mapping.crmField] = value;
      }
    });

    return normalizedRow;
  });
}
