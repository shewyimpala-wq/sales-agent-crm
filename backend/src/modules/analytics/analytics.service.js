import { pool } from '../../db/pool.js';

export async function getOverview() {
  const [shops, returns, agents] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS total FROM shops'),
    pool.query('SELECT COUNT(*)::int AS total FROM returns'),
    pool.query("SELECT COUNT(*)::int AS total FROM agents WHERE role = 'agent'")
  ]);

  return {
    totalShops: shops.rows[0].total,
    totalReturns: returns.rows[0].total,
    totalAgents: agents.rows[0].total
  };
}

export async function returnsByAgent() {
  const { rows } = await pool.query(`
    SELECT a.id AS agent_id, a.name AS agent_name, COUNT(r.id)::int AS returns_count,
           COALESCE(SUM(r.quantity), 0)::int AS total_quantity
    FROM agents a
    LEFT JOIN returns r ON r.agent_id = a.id
    WHERE a.role = 'agent'
    GROUP BY a.id, a.name
    ORDER BY returns_count DESC, total_quantity DESC
  `);

  return rows;
}
