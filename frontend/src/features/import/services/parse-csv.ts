'use client';

import Papa from 'papaparse';
import type { CsvParseResult } from '@/features/import/types';

export function parseCsvFile(file: File): Promise<CsvParseResult> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message || 'CSV parse error'));
          return;
        }

        resolve({
          headers: results.meta.fields ?? [],
          rows: results.data,
        });
      },
      error: (error) => reject(error),
    });
  });
}
