import { z } from 'zod';

export const telegramAuthSchema = z.object({
  telegram_id: z.coerce.number().int(),
  name: z.string().min(2),
  role: z.enum(['admin', 'agent']).optional()
});
