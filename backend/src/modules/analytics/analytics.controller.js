import { getOverview, returnsByAgent } from './analytics.service.js';

export async function getAnalyticsOverview(req, res) {
  const [overview, byAgent] = await Promise.all([getOverview(), returnsByAgent()]);
  return res.json({ overview, byAgent });
}
