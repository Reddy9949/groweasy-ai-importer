import dotenv from 'dotenv';
import { settingsService } from '../../settings.service';
import { RateLimitError } from '../gemini';

dotenv.config();

export interface AIProvider {
  name: string;
  generate(prompt: string): Promise<string>;
}

export class OllamaProvider implements AIProvider {
  name = 'ollama';

  async generate(prompt: string): Promise<string> {
    const settings = settingsService.getSettings();
    const url = settings.ollamaUrl || process.env.OLLAMA_URL || 'http://localhost:11434';
    const model = settings.ollamaModel || process.env.OLLAMA_MODEL || 'llama3';

    const response = await fetch(`${url}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt, stream: false }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new RateLimitError(`Ollama request failed: 429 Rate Limit`);
      }
      throw new Error(`Ollama request failed: ${response.status}`);
    }

    const payload = await response.json();
    return payload?.response ?? '[]';
  }
}
