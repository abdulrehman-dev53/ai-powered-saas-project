import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not sign in. Check your details.');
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
            File a flight plan.<br />Get the copy on landing.
          </p>
          <p className="mt-4 text-ink-soft/80 max-w-sm">
            Set the topic, tone and length once — ContentPilot drafts the post, ad or product copy for you.
          </p>
        </div>
        <div className="font-mono text-xs text-ink-soft/60">contentpilot.ai · client showcase build</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-semibold mb-1">Sign in</h1>
          <p className="text-ink-soft text-sm mb-8">Welcome back. Enter your details to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-amber focus:ring-1 focus:ring-amber outline-none transition"
                placeholder="••••••••"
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
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="text-sm text-ink-soft mt-6">
            New here?{' '}
            <Link to="/register" className="text-ink font-medium underline underline-offset-2">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
