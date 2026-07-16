import { settingsService } from '../settings.service';
import { GeminiProvider } from './providers/gemini';
import { GroqProvider } from './providers/groq';
import { OllamaProvider } from './providers/ollama';

export interface AIProvider {
  name: string;
  generate(prompt: string): Promise<string>;
}

export function createProvider(providerName?: string): AIProvider {
  const activeProvider = providerName || settingsService.getSettings().activeProvider || process.env.AI_PROVIDER || 'gemini';

  switch (activeProvider.toLowerCase()) {
    case 'groq':
      return new GroqProvider();
    case 'ollama':
      return new OllamaProvider();
    case 'gemini':
    default:
      return new GeminiProvider();
  }
}
