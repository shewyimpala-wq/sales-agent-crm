import { z } from 'zod';
import { assignShop, createShop, getShopById, listShops, updateShop } from './shops.service.js';

const shopSchema = z.object({
  name: z.string().min(2),
  address: z.string().min(4),
  phone: z.string().min(3).optional().nullable(),
  agent_id: z.number().int().optional().nullable()
});

const assignSchema = z.object({ agent_id: z.number().int().nullable() });

export async function postShop(req, res) {
  const data = shopSchema.parse(req.body);
  const shop = await createShop(data);
  return res.status(201).json(shop);
}

export async function getShops(req, res) {
  const agentId = req.query.agent_id ? Number(req.query.agent_id) : undefined;
  const shops = await listShops({ agentId });
  return res.json(shops);
}

export async function getShop(req, res) {
  const shop = await getShopById(Number(req.params.id));
  if (!shop) return res.status(404).json({ message: 'Shop not found' });
  return res.json(shop);
}

export async function putShop(req, res) {
  const data = shopSchema.parse(req.body);
  const shop = await updateShop(Number(req.params.id), data);
  if (!shop) return res.status(404).json({ message: 'Shop not found' });
  return res.json(shop);
}

export async function patchAssignShop(req, res) {
  const { agent_id } = assignSchema.parse(req.body);
  const shop = await assignShop(Number(req.params.id), agent_id);
  if (!shop) return res.status(404).json({ message: 'Shop not found' });
  return res.json(shop);
}
