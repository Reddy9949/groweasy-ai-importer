import axios from 'axios';

export interface AISettings {
  activeProvider: 'gemini' | 'groq' | 'ollama';
  geminiApiKey: string;
  geminiModel: string;
  groqApiKey: string;
  groqModel: string;
  ollamaUrl: string;
  ollamaModel: string;
  batchSize: number;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000',
  timeout: 15000,
});

export async function getSettings(): Promise<AISettings> {
  const response = await api.get<AISettings>('/api/settings');
  return response.data;
}

export async function saveSettings(settings: AISettings): Promise<AISettings> {
  const response = await api.post<{ success: boolean; settings: AISettings }>('/api/settings', settings);
  return response.data.settings;
}

export async function testConnection(payload: {
  provider: 'gemini' | 'groq' | 'ollama';
  geminiApiKey?: string;
  geminiModel?: string;
  groqApiKey?: string;
  groqModel?: string;
  ollamaUrl?: string;
  ollamaModel?: string;
}): Promise<{ success: boolean; message: string }> {
  const response = await api.post<{ success: boolean; message: string }>('/api/settings/test-connection', payload);
  return response.data;
}
