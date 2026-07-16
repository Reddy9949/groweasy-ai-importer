import { batchRows, chunkByPromptSize, buildPrompt, parseGeminiResponse, validateCrmRecords, withRetry, RateLimitError } from './gemini';
import type { CRMRecord } from './gemini';
import { createProvider } from './factory';
import { settingsService } from '../settings.service';

const FREE_TIER_MAX_CALLS_PER_MINUTE = 5;
const SAFE_INTERVAL_MS = Math.ceil(60000 / FREE_TIER_MAX_CALLS_PER_MINUTE); // ~12000ms

function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function extractCrmRecords(normalizedRows: Array<Record<string, string>>): Promise<CRMRecord[]> {
  const provider = createProvider();
  const allResults: CRMRecord[] = [];

  const settings = settingsService.getSettings();
  const batchSize = settings.batchSize || 5;

  // Smart chunking: batch in groups of at most batchSize rows to prevent output truncation (SyntaxError) and manage token limits.
  const batches = chunkByPromptSize(normalizedRows, batchSize, 8000);

  for (let i = 0; i < batches.length; i += 1) {
    const batch = batches[i];

    const prompt = buildPrompt(batch);

    try {
      console.log("Calling AI");
      const rawResponse = await withRetry(async () => provider.generate(prompt));
      const parsed = parseGeminiResponse(rawResponse);
      const validated = validateCrmRecords(parsed);
      allResults.push(...validated);
    } catch (err) {
      if (err instanceof RateLimitError) {
        // respect retryAfter if provided, otherwise use SAFE_INTERVAL_MS
        const waitMs = (err.retryAfter ? err.retryAfter * 1000 : SAFE_INTERVAL_MS) + 1000;
        console.warn(`Rate limit encountered. Waiting ${waitMs}ms before next batch.`);
        await delay(waitMs);
        // retry this batch once more after waiting
        try {
          const rawResponse = await withRetry(async () => provider.generate(prompt));
          const parsed = parseGeminiResponse(rawResponse);
          const validated = validateCrmRecords(parsed);
          allResults.push(...validated);
        } catch (err2) {
          console.error('Batch failed after rate limit retry, falling back to no-AI normalization for this batch.', err2);
          // fallback: push sanitized input as CRM-like records
          allResults.push(...batch.map((r) => ({ ...r })) as unknown as CRMRecord[]);
        }
      } else {
        console.error('Batch failed, using fallback for this batch.', err);
        allResults.push(...batch.map((r) => ({ ...r })) as unknown as CRMRecord[]);
      }
    }

    // throttle between batches to stay under free tier
    if (i < batches.length - 1) {
      await delay(SAFE_INTERVAL_MS);
    }
  }

  return allResults;
}
