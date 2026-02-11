import { pool } from '../../db/pool.js';

export async function createShop(data) {
  const { rows } = await pool.query(
    `INSERT INTO shops (name, address, phone, agent_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, address, phone, agent_id, created_at`,
    [data.name, data.address, data.phone, data.agent_id]
  );
  return rows[0];
}

export async function listShops({ agentId }) {
  let query = `
    SELECT s.id, s.name, s.address, s.phone, s.agent_id, s.created_at, a.name AS agent_name
    FROM shops s
    LEFT JOIN agents a ON a.id = s.agent_id
  `;
  const params = [];
  if (agentId) {
    params.push(agentId);
    query += ' WHERE s.agent_id = $1';
  }
  query += ' ORDER BY s.id DESC';
  const { rows } = await pool.query(query, params);
  return rows;
}

export async function updateShop(id, data) {
  const { rows } = await pool.query(
    `UPDATE shops
     SET name = $2, address = $3, phone = $4, agent_id = $5
     WHERE id = $1
     RETURNING id, name, address, phone, agent_id, created_at`,
    [id, data.name, data.address, data.phone, data.agent_id]
  );
  return rows[0];
}

export async function getShopById(id) {
  const { rows } = await pool.query(
    `SELECT s.id, s.name, s.address, s.phone, s.agent_id, s.created_at, a.name AS agent_name
     FROM shops s
     LEFT JOIN agents a ON a.id = s.agent_id
     WHERE s.id = $1`,
    [id]
  );
  return rows[0];
}

export async function assignShop(id, agentId) {
  const { rows } = await pool.query(
    'UPDATE shops SET agent_id = $2 WHERE id = $1 RETURNING id, name, address, phone, agent_id, created_at',
    [id, agentId]
  );
  return rows[0];
}
