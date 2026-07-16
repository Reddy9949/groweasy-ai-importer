import dotenv from 'dotenv';
import { settingsService } from '../../settings.service';
import { RateLimitError } from '../gemini';

dotenv.config();

export interface AIProvider {
  name: string;
  generate(prompt: string): Promise<string>;
}

export class GroqProvider implements AIProvider {
  name = 'groq';

  async generate(prompt: string): Promise<string> {
    const settings = settingsService.getSettings();
    const apiKey = settings.groqApiKey || process.env.GROQ_API_KEY;
    const model = settings.groqModel || process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

    if (!apiKey) {
      return JSON.stringify([]);
    }

    console.log("Sending prompt to Groq");
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        const retryAfterHeader = response.headers.get('retry-after');
        const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;
        throw new RateLimitError(`Groq request failed: 429 Rate Limit`, retryAfter);
      }
      throw new Error(`Groq request failed: ${response.status}`);
    }

    const payload = await response.json();
    console.log("Groq responded");
    return payload?.choices?.[0]?.message?.content ?? '[]';
  }
}
