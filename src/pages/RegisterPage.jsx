import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex">
      <div className="hidden lg:flex w-1/2 bg-ink text-bg flex-col justify-between p-12">
        <div className="font-display text-2xl font-semibold tracking-tight">
          ContentPilot <span className="text-amber">AI</span>
        </div>
        <div>
          <p className="font-display text-4xl leading-tight max-w-md">
            Every plan starts<br />with a destination.
          </p>
          <p className="mt-4 text-ink-soft/80 max-w-sm">
            Create your workspace, set up a project, and generate your first piece of on-brand copy in under a minute.
          </p>
        </div>
        <div className="font-mono text-xs text-ink-soft/60">contentpilot.ai · client showcase build</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-semibold mb-1">Create your account</h1>
          <p className="text-ink-soft text-sm mb-8">Free plan includes 20 generations a month.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="name">Full name</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-amber focus:ring-1 focus:ring-amber outline-none transition"
                placeholder="Abdul Rehman"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-amber focus:ring-1 focus:ring-amber outline-none transition"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-amber focus:ring-1 focus:ring-amber outline-none transition"
                placeholder="At least 6 characters"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-ink text-bg font-medium py-2.5 text-sm hover:bg-ink/90 transition disabled:opacity-50"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="text-sm text-ink-soft mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-ink font-medium underline underline-offset-2">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
