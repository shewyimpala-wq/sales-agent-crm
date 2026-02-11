import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const [telegramId, setTelegramId] = useState('111111111');
  const [name, setName] = useState('Admin User');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/shops" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/telegram', {
        telegram_id: Number(telegramId),
        name,
        role: 'admin'
      });
      if (data.user.role !== 'admin') {
        setError('This dashboard is only for admin users.');
        return;
      }
      login(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Admin Login</h1>
        <p className="text-sm text-slate-500">Use seeded admin Telegram ID by default.</p>
        <input className="w-full border p-2 rounded" placeholder="Telegram ID" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
}
