// Use client2 which contains rate-limit-aware logic; keep original client as fallback
export { sendPrompt } from './client2';
export { shouldRetryGeminiError, RateLimitError } from './client2';
export { buildPrompt } from './prompt';
export { parseGeminiResponse } from './parser';
export { validateCrmRecords } from './validator';
export { batchRows, chunkByPromptSize } from './batch';
export { withRetry } from './retry';
export type { CRMRecord } from './schema';
