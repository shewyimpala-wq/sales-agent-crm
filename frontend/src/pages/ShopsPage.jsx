import { useEffect, useState } from 'react';
import api from '../api/client';

export default function ShopsPage() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    api.get('/shops').then((res) => setShops(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Shops</h2>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100"><tr><th className="p-2 text-left">ID</th><th className="p-2 text-left">Name</th><th className="p-2 text-left">Address</th><th className="p-2 text-left">Agent</th></tr></thead>
          <tbody>
            {shops.map((s) => <tr key={s.id} className="border-t"><td className="p-2">{s.id}</td><td className="p-2">{s.name}</td><td className="p-2">{s.address}</td><td className="p-2">{s.agent_name || '-'}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
