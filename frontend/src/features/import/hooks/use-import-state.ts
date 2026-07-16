'use client';

import { useMemo, useState } from 'react';
import type { CsvParseResult, DetectedField, ParseStatus } from '@/features/import/types';
import { parseCsvFile } from '@/features/import/services/parse-csv';

const fieldNames = [
  'Created At',
  'Name',
  'Email',
  'Country Code',
  'Mobile Without Country Code',
  'Company',
  'City',
  'State',
  'Country',
  'Lead Owner',
  'CRM Status',
  'CRM Note',
  'Data Source',
  'Possession Time',
  'Description',
];

export function useImportState() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<ParseStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CsvParseResult | null>(null);
  const [search, setSearch] = useState('');

  const uploadFile = async (nextFile: File) => {
    setError(null);
    setFile(nextFile);
    setStatus('parsing');

    try {
      const parsed = await parseCsvFile(nextFile);
      setResult(parsed);
      setStatus('parsed');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to parse CSV');
      setStatus('error');
    }
  };

  const removeFile = () => {
    setFile(null);
    setResult(null);
    setStatus('idle');
    setError(null);
  };

  const detectedFields = useMemo<DetectedField[]>(() => {
    if (!result?.headers.length) {
      return fieldNames.map((name) => ({ name, status: 'missing', label: name }));
    }

    const normalizedHeaders = result.headers.map((header) => header.toLowerCase());

    return fieldNames.map((name) => {
      const normalized = name.toLowerCase();
      if (normalizedHeaders.includes(normalized)) {
        return { name, status: 'detected', label: name };
      }
      if (normalizedHeaders.some((header) => header.includes(normalized) || normalized.includes(header))) {
        return { name, status: 'uncertain', label: name };
      }
      return { name, status: 'missing', label: name };
    });
  }, [result]);

  const rows = result?.rows ?? [];
  const headers = result?.headers ?? [];

  return { file, status, error, result, headers, rows, search, detectedFields, uploadFile, removeFile, setSearch };
}
