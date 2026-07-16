import { sendPrompt } from '../gemini/client2';

export interface AIProvider {
  name: string;
  generate(prompt: string): Promise<string>;
}

export class GeminiProvider implements AIProvider {
  name = 'gemini';

  async generate(prompt: string): Promise<string> {
    return sendPrompt(prompt);
  }
}
