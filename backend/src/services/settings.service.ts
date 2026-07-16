import fs from 'fs';
import path from 'path';
import type { SettingsPayload } from '../schemas/settings.schema';

const SETTINGS_FILE = path.join(process.cwd(), 'settings.json');

export class SettingsService {
  private cache: Partial<SettingsPayload> = {};

  constructor() {
    this.cache = this.loadFromFile();
  }

  private loadFromFile(): Partial<SettingsPayload> {
    try {
      if (fs.existsSync(SETTINGS_FILE)) {
        const fileContent = fs.readFileSync(SETTINGS_FILE, 'utf-8');
        return JSON.parse(fileContent) || {};
      }
    } catch (error) {
      console.error('Error loading settings from file:', error);
    }
    return {};
  }

  public getSettings(): SettingsPayload {
    return {
      activeProvider: this.cache.activeProvider || (process.env.AI_PROVIDER as any) || 'gemini',
      geminiApiKey: this.cache.geminiApiKey || process.env.GEMINI_API_KEY || '',
      geminiModel: this.cache.geminiModel || process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      groqApiKey: this.cache.groqApiKey || process.env.GROQ_API_KEY || '',
      groqModel: this.cache.groqModel || process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      ollamaUrl: this.cache.ollamaUrl || process.env.OLLAMA_URL || 'http://localhost:11434',
      ollamaModel: this.cache.ollamaModel || process.env.OLLAMA_MODEL || 'llama3',
      batchSize: this.cache.batchSize !== undefined ? this.cache.batchSize : 5,
    };
  }

  public getMaskedSettings(): SettingsPayload {
    const current = this.getSettings();
    const mask = (val?: string) => (val ? '••••••••' : '');
    return {
      ...current,
      geminiApiKey: mask(current.geminiApiKey),
      groqApiKey: mask(current.groqApiKey),
    };
  }

  public saveSettings(newSettings: SettingsPayload): SettingsPayload {
    const current = this.getSettings();
    const updated = { ...newSettings };

    if (newSettings.geminiApiKey === '••••••••') {
      updated.geminiApiKey = current.geminiApiKey;
    }
    if (newSettings.groqApiKey === '••••••••') {
      updated.groqApiKey = current.groqApiKey;
    }

    this.cache = updated;

    try {
      fs.writeFileSync(SETTINGS_FILE, JSON.stringify(updated, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to write settings file:', error);
    }

    return this.getMaskedSettings();
  }
}

export const settingsService = new SettingsService();
