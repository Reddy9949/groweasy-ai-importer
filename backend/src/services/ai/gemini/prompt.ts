function sanitizeRow(row: Record<string, string>): Record<string, string> {
  return Object.entries(row).reduce<Record<string, string>>((acc, [key, value]) => {
    const cleanedValue = String(value ?? '').trim();
    if (cleanedValue) {
      acc[key] = cleanedValue;
    }
    return acc;
  }, {});
}

export function buildPrompt(normalizedRows: Array<Record<string, string>>): string {
  const filteredRows = normalizedRows.map(sanitizeRow);

  return [
    'You are an expert CRM data extraction assistant. Your job is to convert normalized row inputs into compact, structured JSON CRM records.',
    'For each input row, extract and map the fields into a CRM record object with the following fields:',
    '  - created_at: Lead creation date. Must be formatted to be convertible using JavaScript: `new Date(created_at)`. Output formatted as "YYYY-MM-DD HH:mm:ss".',
    '  - name: Lead name',
    '  - email: Primary email. If multiple emails exist, use the first email here and append the others to `crm_note`.',
    '  - country_code: Country code (e.g. +91, +1). Extract this from the phone number fields if present.',
    '  - mobile_without_country_code: Mobile number without the country code prefix.',
    '  - company: Company name',
    '  - city: City name',
    '  - state: State name',
    '  - country: Country name',
    '  - lead_owner: Lead owner email or identifier',
    '  - crm_status: Lead status. Must ONLY be one of these exact values: "GOOD_LEAD_FOLLOW_UP", "DID_NOT_CONNECT", "BAD_LEAD", "SALE_DONE". Map any source statuses or notes indicating interest accordingly.',
    '  - crm_note: General notes, remarks, follow-up comments, additional emails, additional mobile numbers, or any info that doesn\'t fit elsewhere. Escape newlines as \\n.',
    '  - data_source: Source. Must ONLY be one of these exact values: "leads_on_demand", "meridian_tower", "eden_park", "varah_swamy", "sarjapur_plots". If none match confidently, leave it empty.',
    '  - possession_time: Property possession time details if mentioned in the row.',
    '  - description: Additional description details.',
    '',
    'Strict constraints:',
    '1. Allowed crm_status values: "GOOD_LEAD_FOLLOW_UP", "DID_NOT_CONNECT", "BAD_LEAD", "SALE_DONE". Do not output any other values.',
    '2. Allowed data_source values: "leads_on_demand", "meridian_tower", "eden_park", "varah_swamy", "sarjapur_plots". If none match, leave it empty.',
    '3. If a record contains neither email nor mobile/phone number, skip it entirely and do not include it in the JSON output.',
    '4. Clean phone numbers. Extract the country code into `country_code` (e.g. "+91") and the rest of the digits into `mobile_without_country_code`. If multiple phone numbers are present, place the first one in those fields, and append subsequent numbers to `crm_note`.',
    '5. Clean emails. If multiple emails are present, place the first one in `email` and append subsequent ones to `crm_note`.',
    '6. Avoid introducing raw line breaks in text values. Escape any line breaks as \\n.',
    '7. Return valid JSON only, inside a single array. Do not wrap in markdown code blocks or add any other text. No explanation.',
    'Expected format: [{"created_at":"...","name":"...","email":"...","country_code":"...","mobile_without_country_code":"...","company":"...","city":"...","state":"...","country":"...","lead_owner":"...","crm_status":"...","crm_note":"...","data_source":"...","possession_time":"...","description":"..."}]',
    `Normalized rows:\n${JSON.stringify(filteredRows, null, 2)}`,
  ].join('\n\n');
}

