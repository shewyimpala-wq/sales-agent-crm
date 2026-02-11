import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  ['shops', 'Shops'],
  ['agents', 'Agents'],
  ['returns', 'Returns'],
  ['analytics', 'Analytics']
];

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="bg-slate-900 text-white p-4 flex justify-between">
        <Link to="/shops" className="font-bold">SalesAgentCRM Admin</Link>
        <div className="flex items-center gap-4">
          <span>{user?.name}</span>
          <button className="bg-slate-700 px-3 py-1 rounded" onClick={logout}>Logout</button>
        </div>
      </header>
      <div className="flex">
        <aside className="w-56 bg-white border-r min-h-[calc(100vh-64px)] p-4 space-y-3">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={`/${to}`}
              className={({ isActive }) => `block p-2 rounded ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
            >
              {label}
            </NavLink>
          ))}
        </aside>
        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
