import { crmRecordArraySchema } from './schema';
import type { CRMRecord } from './schema';

export function validateCrmRecords(input: unknown): CRMRecord[] {
  const parsed = crmRecordArraySchema.safeParse(input);

  if (!parsed.success) {
    throw new Error('Gemini returned invalid CRM JSON');
  }

  return parsed.data;
}
