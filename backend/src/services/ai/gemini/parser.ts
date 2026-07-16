export function parseGeminiResponse(raw: string): Array<Record<string, string>> {
  const normalized = raw.trim();
  const candidate = normalized
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  if (!candidate) {
    return [];
  }

  return JSON.parse(candidate) as Array<Record<string, string>>;
}
