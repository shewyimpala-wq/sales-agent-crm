import { pool } from '../../db/pool.js';

export async function listAgents() {
  const { rows } = await pool.query('SELECT id, telegram_id, name, role, created_at FROM agents ORDER BY id');
  return rows;
}

export async function updateAgentRole(id, role) {
  const { rows } = await pool.query(
    'UPDATE agents SET role = $2 WHERE id = $1 RETURNING id, telegram_id, name, role, created_at',
    [id, role]
  );
  return rows[0];
}
