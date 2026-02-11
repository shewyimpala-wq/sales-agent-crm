import { pool } from '../../db/pool.js';

export async function createReturn(data) {
  const { rows } = await pool.query(
    `INSERT INTO returns (shop_id, agent_id, product_name, quantity, reason, created_at)
     VALUES ($1, $2, $3, $4, $5, COALESCE($6, NOW()))
     RETURNING id, shop_id, agent_id, product_name, quantity, reason, created_at`,
    [data.shop_id, data.agent_id, data.product_name, data.quantity, data.reason, data.created_at]
  );
  return rows[0];
}

export async function listReturns(filters) {
  const where = [];
  const params = [];

  if (filters.agentId) {
    params.push(filters.agentId);
    where.push(`r.agent_id = $${params.length}`);
  }
  if (filters.shopId) {
    params.push(filters.shopId);
    where.push(`r.shop_id = $${params.length}`);
  }
  if (filters.from) {
    params.push(filters.from);
    where.push(`r.created_at >= $${params.length}`);
  }
  if (filters.to) {
    params.push(filters.to);
    where.push(`r.created_at <= $${params.length}`);
  }

  const query = `
    SELECT r.id, r.shop_id, s.name AS shop_name, r.agent_id, a.name AS agent_name,
      r.product_name, r.quantity, r.reason, r.created_at
    FROM returns r
    JOIN shops s ON s.id = r.shop_id
    JOIN agents a ON a.id = r.agent_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY r.created_at DESC
  `;

  const { rows } = await pool.query(query, params);
  return rows;
}
