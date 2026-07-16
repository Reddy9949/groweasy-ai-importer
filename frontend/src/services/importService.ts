import axios from 'axios';
import type { ColumnMapping } from '@/features/import/types';

export interface ConfirmImportPayload {
  headers: string[];
  rows: Record<string, string>[];
  filename?: string;
}

export interface ConfirmImportResponse {
  success: boolean;
  message: string;
  received: {
    headers: number;
    rows: number;
  };
  mapping: ColumnMapping[];
  normalizedRows: Record<string, string>[];
  extractedRecords: Record<string, string>[];
  nextStep: string;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000',
  timeout: 120000,
});

export async function confirmImport(payload: ConfirmImportPayload) {
  try {
    const response = await api.post<ConfirmImportResponse>('/api/import/confirm', payload);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timed out. Please try again.');
      }
      if (error.response) {
        const message = error.response.data?.message ?? 'Invalid import payload';
        throw new Error(message);
      }
      throw new Error('Cannot connect to server');
    }
    throw new Error('Unable to complete import request');
  }
}
