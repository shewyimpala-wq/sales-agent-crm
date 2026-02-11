INSERT INTO agents (telegram_id, name, role)
VALUES
  (111111111, 'Admin User', 'admin'),
  (222222222, 'Agent One', 'agent'),
  (333333333, 'Agent Two', 'agent')
ON CONFLICT (telegram_id) DO NOTHING;

INSERT INTO shops (name, address, phone, agent_id)
VALUES
  ('Shop Alpha', '12 Main Street', '+10000000001', 2),
  ('Shop Beta', '88 South Avenue', '+10000000002', 3)
ON CONFLICT DO NOTHING;
