import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dashboardApi, usageApi } from '../api/endpoints';
import { Icon } from '../components/Icon';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [usage, setUsage] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([dashboardApi.stats(), usageApi.get()])
      .then(([s, u]) => {
        setStats(s.data.data);
        setUsage(u.data.data);
      })
      .catch(() => setError('Could not load your dashboard right now.'));
  }, []);

  return (
    <div className="p-8 max-w-5xl">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Overview</p>
        <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
      </header>

      {error && <div className="rounded-lg bg-red-soft text-red text-sm px-4 py-3 mb-6">{error}</div>}

      {!stats && !error && (
        <p className="text-ink-soft text-sm">Loading…</p>
      )}

      {stats && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Total generations" value={stats.totalGenerations} />
            <StatCard label="This month" value={stats.monthlyGenerations} />
            <StatCard label="Favorites" value={stats.favoriteCount} />
            <StatCard label="Active projects" value={stats.totalProjects} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl border border-border p-6">
              <h2 className="font-display font-semibold mb-4">Content mix</h2>
              {stats.contentTypeBreakdown?.length ? (
                <div className="space-y-3">
                  {stats.contentTypeBreakdown.map((row) => {
                    const max = stats.contentTypeBreakdown[0].count || 1;
                    return (
                      <div key={row._id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize">{row._id.replace(/-/g, ' ')}</span>
                          <span className="font-mono text-ink-soft">{row.count}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-surface overflow-hidden">
                          <div
                            className="h-full bg-amber rounded-full"
                            style={{ width: `${(row.count / max) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyRow />
              )}
            </div>

            <div className="rounded-xl border border-border p-6">
              <h2 className="font-display font-semibold mb-4">Credits this month</h2>
              {usage && (
                <>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="font-mono text-3xl font-medium">{usage.remainingCredits}</span>
                    <span className="text-sm text-ink-soft">/ {usage.planLimits.monthlyCredits} left</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface overflow-hidden mb-4">
                    <div
                      className="h-full bg-teal rounded-full"
                      style={{ width: `${usage.usagePercentage}%` }}
                    />
                  </div>
                </>
              )}
              <Link
                to="/dashboard/generate"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-amber-dark transition"
              >
                <Icon.Generate className="w-4 h-4" />
                New generation
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border border-border p-5">
      <p className="text-xs text-ink-soft mb-1.5">{label}</p>
      <p className="font-mono text-2xl font-medium">{value ?? 0}</p>
    </div>
  );
}

function EmptyRow() {
  return (
    <p className="text-sm text-ink-soft">
      No generations yet. Your first piece of content will show up here.
    </p>
  );
}
