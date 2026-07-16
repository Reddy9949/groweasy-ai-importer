export function calculateConfidence(normalizedHeader: string, alias: string): number {
  const normalizedAlias = alias.toLowerCase().trim();
  const normalizedValue = normalizedHeader.toLowerCase().trim();

  if (normalizedValue === normalizedAlias) {
    return 100;
  }

  if (normalizedValue.includes(normalizedAlias)) {
    return 90;
  }

  if (normalizedValue.startsWith(normalizedAlias)) {
    return 85;
  }

  return 0;
}
