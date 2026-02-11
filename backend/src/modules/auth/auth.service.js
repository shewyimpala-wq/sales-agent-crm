import { pool } from '../../db/pool.js';

export async function upsertAgentFromTelegram({ telegram_id, name, role }) {
  const query = `
    INSERT INTO agents (telegram_id, name, role)
    VALUES ($1, $2, COALESCE($3, 'agent'))
    ON CONFLICT (telegram_id)
    DO UPDATE SET name = EXCLUDED.name
    RETURNING id, telegram_id, name, role
  `;

  const { rows } = await pool.query(query, [telegram_id, name, role]);
  return rows[0];
}
