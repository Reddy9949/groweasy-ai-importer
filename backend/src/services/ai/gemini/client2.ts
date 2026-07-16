import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { settingsService } from "../../settings.service";

dotenv.config();

export function shouldRetryGeminiError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();
  return (
    message.includes("429") ||
    message.includes("503") ||
    message.includes("rate limit") ||
    message.includes("temporar") ||
    message.includes("unavailable") ||
    message.includes("timeout")
  );
}

export class RateLimitError extends Error {
  retryAfter?: number;
  constructor(message?: string, retryAfter?: number) {
    super(message ?? 'Rate limit');
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

function extractRowsFromPrompt(prompt: string): Array<Record<string, string>> {
  const marker = "Normalized rows:\n";
  const payload = prompt.split(marker).pop()?.trim() ?? "[]";

  try {
    const parsed = JSON.parse(payload);

    return parsed
      .map((row: Record<string, unknown>) =>
        Object.entries(row).reduce<Record<string, string>>((acc, [key, value]) => {
          const cleaned = String(value ?? "").trim();

          if (cleaned) {
            acc[key] = cleaned;
          }

          return acc;
        }, {})
      )
      .filter((row: Record<string, string>) => Object.keys(row).length > 0);
  } catch {
    return [];
  }
}

function buildFallbackResponse(prompt: string): string {
  console.warn("⚠ Gemini unavailable. Using fallback.");

  return JSON.stringify(extractRowsFromPrompt(prompt));
}

export async function sendPrompt(prompt: string): Promise<string> {
  const settings = settingsService.getSettings();
  const apiKey = settings.geminiApiKey || process.env.GEMINI_API_KEY;
  const MODEL = settings.geminiModel || process.env.GEMINI_MODEL || "gemini-2.5-flash";

  let aiClient: GoogleGenAI | null = null;
  if (apiKey) {
    aiClient = new GoogleGenAI({ apiKey });
  }

  if (!aiClient) {
    return buildFallbackResponse(prompt);
  }

  let lastError: unknown;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await aiClient.models.generateContent({
        model: MODEL,
        contents: prompt,
      });

      return response.text ?? "[]";
    } catch (error: any) {
      lastError = error;
      console.error(`Gemini SDK Error (attempt ${attempt}/3):`, error?.message ?? error);

      const msg = String(error?.message ?? '').toLowerCase();

      // If rate limited, surface an explicit error so caller can stop further requests
      if (msg.includes('429') || msg.includes('rate limit') || msg.includes('quota')) {
        // Attempt to parse retry-after from response, if present
        const retryAfterMatch = String(error?.message ?? '').match(/retry-after[:=]\s*(\d+)/i);
        const retryAfter = retryAfterMatch ? Number(retryAfterMatch[1]) : undefined;
        throw new RateLimitError('Gemini rate limited', retryAfter);
      }

      if (!shouldRetryGeminiError(error) || attempt === 3) {
        break;
      }

      // small backoff between internal retries
      await new Promise((r) => setTimeout(r, attempt * 500));
    }
  }

  console.warn("⚠ Gemini unavailable after retries. Using fallback.");
  return buildFallbackResponse(prompt);
}
