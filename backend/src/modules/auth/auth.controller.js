import { telegramAuthSchema } from './auth.schemas.js';
import { upsertAgentFromTelegram } from './auth.service.js';
import { signToken } from '../../utils/jwt.js';

export async function telegramLogin(req, res) {
  const input = telegramAuthSchema.parse(req.body);
  const agent = await upsertAgentFromTelegram(input);

  const token = signToken({
    sub: agent.id,
    telegram_id: agent.telegram_id,
    role: agent.role,
    name: agent.name
  });

  return res.json({ token, user: agent });
}
