const test = require('node:test');
const assert = require('node:assert/strict');

const { parseGeminiResponse } = require('../dist/services/ai/gemini/parser');

test('parseGeminiResponse extracts JSON from markdown fences', () => {
  const raw = '```json\n[{"name":"Rahul","mobile":"9876543210","crm_note":"Interested"}]\n```';

  const parsed = parseGeminiResponse(raw);

  assert.deepEqual(parsed, [{ name: 'Rahul', mobile: '9876543210', crm_note: 'Interested' }]);
});
