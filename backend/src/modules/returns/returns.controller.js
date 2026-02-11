import { z } from 'zod';
import { createReturn, listReturns } from './returns.service.js';

const createReturnSchema = z.object({
  shop_id: z.number().int(),
  agent_id: z.number().int().optional(),
  product_name: z.string().min(2),
  quantity: z.number().int().positive(),
  reason: z.string().min(2),
  created_at: z.string().datetime().optional()
});

export async function postReturn(req, res) {
  const parsed = createReturnSchema.parse(req.body);
  const payload = {
    ...parsed,
    agent_id: req.user.role === 'agent' ? req.user.sub : parsed.agent_id
  };

  if (!payload.agent_id) {
    return res.status(400).json({ message: 'agent_id is required for admin-created returns' });
  }

  const result = await createReturn(payload);
  return res.status(201).json(result);
}

export async function getReturns(req, res) {
  const filters = {
    agentId: req.user.role === 'agent' ? req.user.sub : req.query.agent_id ? Number(req.query.agent_id) : undefined,
    shopId: req.query.shop_id ? Number(req.query.shop_id) : undefined,
    from: req.query.from,
    to: req.query.to
  };

  const rows = await listReturns(filters);
  return res.json(rows);
}
