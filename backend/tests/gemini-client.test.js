const test = require('node:test');
const assert = require('node:assert/strict');

const { shouldRetryGeminiError } = require('../dist/services/ai/gemini/client2.js');

test('shouldRetryGeminiError retries transient Gemini failures', () => {
  assert.equal(shouldRetryGeminiError(new Error('503 service unavailable')), true);
  assert.equal(shouldRetryGeminiError(new Error('429 rate limit exceeded')), true);
  assert.equal(shouldRetryGeminiError(new Error('invalid API key')), false);
});
