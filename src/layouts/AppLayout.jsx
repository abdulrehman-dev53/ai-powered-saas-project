import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: Icon.Dashboard, end: true },
  { to: '/dashboard/generate', label: 'Generate', icon: Icon.Generate },
  { to: '/dashboard/projects', label: 'Projects', icon: Icon.Projects },
  { to: '/dashboard/history', label: 'History', icon: Icon.History },
  { to: '/dashboard/billing', label: 'Billing', icon: Icon.Billing }
];

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-bg flex">
      <aside className="w-60 shrink-0 border-r border-border flex flex-col">
        <div className="h-16 flex items-center px-5 border-b border-border">
          <span className="font-display font-semibold text-lg tracking-tight">
            ContentPilot <span className="text-amber">AI</span>
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-ink text-bg'
                    : 'text-ink-soft hover:bg-surface hover:text-ink'
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-border">
          <div className="px-3 py-2 mb-1">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-ink-soft truncate">{user?.email}</p>
            <span className="inline-block mt-1.5 text-[10px] font-mono uppercase tracking-wider bg-amber/15 text-amber-dark px-2 py-0.5 rounded-full">
              {user?.subscription?.plan || 'free'} plan
            </span>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink transition"
          >
            <Icon.Logout className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
