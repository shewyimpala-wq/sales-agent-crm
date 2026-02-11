import { useEffect, useState } from 'react';
import api from '../api/client';

export default function ReturnsPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get('/returns').then((res) => setRows(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Returns</h2>
      <div className="space-y-3">
        {rows.map((r) => (
          <article key={r.id} className="bg-white p-4 rounded shadow">
            <p className="font-medium">{r.product_name} x {r.quantity} · {r.shop_name}</p>
            <p className="text-sm text-slate-500">Agent: {r.agent_name} · {new Date(r.created_at).toLocaleString()}</p>
            <p className="text-sm mt-1">Reason: {r.reason}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
