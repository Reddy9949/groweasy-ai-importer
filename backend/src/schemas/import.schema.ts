import { z } from 'zod';

export const importSchema = z.object({
  headers: z.array(z.string()).min(1),
  rows: z.array(z.record(z.string(), z.string())).min(1),
  filename: z.string().optional(),
});

export type ImportPayload = z.infer<typeof importSchema>;
