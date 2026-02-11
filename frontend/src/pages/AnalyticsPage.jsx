import { useEffect, useState } from 'react';
import api from '../api/client';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get('/analytics/overview').then((res) => setAnalytics(res.data));
  }, []);

  if (!analytics) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded shadow p-4"><p className="text-sm text-slate-500">Total Shops</p><p className="text-3xl font-bold">{analytics.overview.totalShops}</p></div>
        <div className="bg-white rounded shadow p-4"><p className="text-sm text-slate-500">Total Returns</p><p className="text-3xl font-bold">{analytics.overview.totalReturns}</p></div>
        <div className="bg-white rounded shadow p-4"><p className="text-sm text-slate-500">Total Agents</p><p className="text-3xl font-bold">{analytics.overview.totalAgents}</p></div>
      </div>
      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-3">Agent performance</h3>
        {analytics.byAgent.map((a) => (
          <p key={a.agent_id} className="text-sm">{a.agent_name}: {a.returns_count} returns, {a.total_quantity} units</p>
        ))}
      </div>
    </div>
  );
}
