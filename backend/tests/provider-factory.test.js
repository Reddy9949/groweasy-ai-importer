const test = require('node:test');
const assert = require('node:assert/strict');

const { createProvider } = require('../dist/services/ai/factory');

test('createProvider selects groq when configured', () => {
  process.env.AI_PROVIDER = 'groq';
  const provider = createProvider();
  assert.equal(provider.name, 'groq');
});

test('createProvider falls back to gemini when requested', () => {
  process.env.AI_PROVIDER = 'gemini';
  const provider = createProvider();
  assert.equal(provider.name, 'gemini');
});
