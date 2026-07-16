import { z } from 'zod';

export const settingsSchema = z.object({
  activeProvider: z.enum(['gemini', 'groq', 'ollama']),
  geminiApiKey: z.string().optional().or(z.literal('')),
  geminiModel: z.string().optional().or(z.literal('')),
  groqApiKey: z.string().optional().or(z.literal('')),
  groqModel: z.string().optional().or(z.literal('')),
  ollamaUrl: z.string().optional().or(z.literal('')),
  ollamaModel: z.string().optional().or(z.literal('')),
  batchSize: z.number().int().min(1).max(100).optional().default(5),
});

export type SettingsPayload = z.infer<typeof settingsSchema>;

export const testConnectionSchema = z.object({
  provider: z.enum(['gemini', 'groq', 'ollama']),
  geminiApiKey: z.string().optional().or(z.literal('')),
  geminiModel: z.string().optional().or(z.literal('')),
  groqApiKey: z.string().optional().or(z.literal('')),
  groqModel: z.string().optional().or(z.literal('')),
  ollamaUrl: z.string().optional().or(z.literal('')),
  ollamaModel: z.string().optional().or(z.literal('')),
});

export type TestConnectionPayload = z.infer<typeof testConnectionSchema>;

