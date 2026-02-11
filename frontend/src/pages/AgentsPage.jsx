import { useEffect, useState } from 'react';
import api from '../api/client';

export default function AgentsPage() {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    api.get('/agents').then((res) => setAgents(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Agents</h2>
      <div className="grid gap-3">
        {agents.map((a) => (
          <div key={a.id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <p className="font-medium">{a.name}</p>
              <p className="text-sm text-slate-500">Telegram: {a.telegram_id}</p>
            </div>
            <span className="capitalize bg-slate-100 px-2 py-1 rounded text-sm">{a.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
