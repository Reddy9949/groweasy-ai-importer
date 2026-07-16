import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export function shouldRetryGeminiError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();
  return message.includes("429") || message.includes("503") || message.includes("rate limit") || message.includes("temporarily") || message.includes("unavailable") || message.includes("timeout");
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
  if (!ai) {
    return buildFallbackResponse(prompt);
  }

  let lastError: unknown;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
      });

      return response.text ?? "[]";
    } catch (error) {
      lastError = error;
      console.error(`Gemini SDK Error (attempt ${attempt}/3):`, error);

      if (!shouldRetryGeminiError(error as Error) || attempt === 3) {
        break;
      }
    }
  }

  console.warn("⚠ Gemini unavailable after retries. Using fallback.");
  return buildFallbackResponse(prompt);
}