import type { Request, Response } from 'express';
import { settingsService } from '../services/settings.service';
import { settingsSchema, testConnectionSchema } from '../schemas/settings.schema';
import { GoogleGenAI } from '@google/genai';

export async function getSettings(req: Request, res: Response) {
  return res.status(200).json(settingsService.getMaskedSettings());
}

export async function updateSettings(req: Request, res: Response) {
  const parseResult = settingsSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({
      success: false,
      message: 'Invalid settings configuration',
      errors: parseResult.error.format(),
    });
  }

  const updated = settingsService.saveSettings(parseResult.data);
  return res.status(200).json({
    success: true,
    message: 'Settings saved successfully',
    settings: updated,
  });
}

export async function testConnection(req: Request, res: Response) {
  const parseResult = testConnectionSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({
      success: false,
      message: 'Invalid connection test payload',
      errors: parseResult.error.format(),
    });
  }

  const payload = parseResult.data;
  const currentSettings = settingsService.getSettings();

  const geminiKey = payload.geminiApiKey === '••••••••' ? currentSettings.geminiApiKey : payload.geminiApiKey;
  const groqKey = payload.groqApiKey === '••••••••' ? currentSettings.groqApiKey : payload.groqApiKey;

  try {
    if (payload.provider === 'gemini') {
      const apiKey = geminiKey || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Gemini API key is not configured');
      }
      const model = payload.geminiModel || currentSettings.geminiModel || 'gemini-2.5-flash';
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model,
        contents: "Return the word 'ok'",
      });
      if (response.text) {
        return res.status(200).json({ success: true, message: 'Gemini connection successful' });
      } else {
        throw new Error('Received empty response from Gemini');
      }
    } else if (payload.provider === 'groq') {
      const apiKey = groqKey || process.env.GROQ_API_KEY;
      if (!apiKey) {
        throw new Error('Groq API key is not configured');
      }
      const model = payload.groqModel || currentSettings.groqModel || 'llama-3.3-70b-versatile';
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: "Return the word 'ok'" }],
          temperature: 0,
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq returned status ${response.status}`);
      }
      return res.status(200).json({ success: true, message: 'Groq connection successful' });
    } else if (payload.provider === 'ollama') {
      const url = payload.ollamaUrl || currentSettings.ollamaUrl || 'http://localhost:11434';
      const model = payload.ollamaModel || currentSettings.ollamaModel || 'llama3';

      const response = await fetch(`${url}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, prompt: "Return the word 'ok'", stream: false }),
      });

      if (!response.ok) {
        throw new Error(`Ollama returned status ${response.status}`);
      }
      return res.status(200).json({ success: true, message: 'Ollama connection successful' });
    }

    throw new Error('Unsupported AI Provider');
  } catch (error: any) {
    console.error('Connection test failed:', error);
    return res.status(500).json({
      success: false,
      message: error?.message || 'Connection test failed',
    });
  }
}
