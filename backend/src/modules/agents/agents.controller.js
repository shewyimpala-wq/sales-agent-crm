import { z } from 'zod';
import { listAgents, updateAgentRole } from './agents.service.js';

const roleSchema = z.object({ role: z.enum(['admin', 'agent']) });

export async function getAgents(req, res) {
  const agents = await listAgents();
  return res.json(agents);
}

export async function patchAgentRole(req, res) {
  const id = Number(req.params.id);
  const { role } = roleSchema.parse(req.body);
  const agent = await updateAgentRole(id, role);
  if (!agent) return res.status(404).json({ message: 'Agent not found' });
  return res.json(agent);
}
