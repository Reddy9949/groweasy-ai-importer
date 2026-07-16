import axios from 'axios';

export interface HistoryRecord {
  id: string;
  filename: string;
  rowCount: number;
  provider: string;
  mappingAccuracy: number;
  createdAt: string;
  status: 'completed' | 'failed';
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000',
  timeout: 10000,
});

export async function getHistory(): Promise<HistoryRecord[]> {
  const response = await api.get<HistoryRecord[]>('/api/history');
  return response.data;
}

export async function clearHistory(): Promise<void> {
  await api.delete('/api/history');
}
