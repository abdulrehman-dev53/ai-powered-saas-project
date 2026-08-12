import { useEffect, useState } from 'react';
import { subscriptionsApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

export default function BillingPage() {
  const { user, setUser } = useAuth();
  const [plans, setPlans] = useState(null);
  const [message, setMessage] = useState('');
  const [loadingPlan, setLoadingPlan] = useState('');

  useEffect(() => {
    subscriptionsApi.list().then((res) => setPlans(res.data.data.availablePlans));
  }, []);

  const handleUpgrade = async (planKey) => {
    setMessage('');
    setLoadingPlan(planKey);
    try {
      const res = await subscriptionsApi.checkout(planKey);
      setMessage(res.data.message);
      const updated = { ...user, subscription: res.data.data.subscription };
      setUser(updated);
      localStorage.setItem('cp_user', JSON.stringify(updated));
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not upgrade right now.');
    } finally {
      setLoadingPlan('');
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Account</p>
        <h1 className="font-display text-2xl font-semibold">Billing</h1>
        <p className="text-ink-soft text-sm mt-1">
          Currently on the <span className="capitalize font-medium text-ink">{user?.subscription?.plan}</span> plan.
        </p>
      </header>

      {message && (
        <div className="rounded-lg bg-teal-soft text-teal text-sm px-4 py-3 mb-6">{message}</div>
      )}

      {!plans && <p className="text-sm text-ink-soft">Loading plans…</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans && Object.entries(plans).map(([key, plan]) => {
          const isCurrent = user?.subscription?.plan === key;
          return (
            <div
              key={key}
              className={`rounded-xl border p-6 flex flex-col ${
                isCurrent ? 'border-amber ring-1 ring-amber' : 'border-border'
              }`}
            >
              <h3 className="font-display font-semibold text-lg">{plan.name}</h3>
              <p className="font-mono text-2xl mt-2 mb-4">
                ${plan.price}<span className="text-sm text-ink-soft">/mo</span>
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-ink-soft flex gap-2">
                    <span className="text-teal">·</span>{f}
                  </li>
                ))}
              </ul>
              {isCurrent ? (
                <span className="text-center text-sm font-medium text-amber-dark py-2">Current plan</span>
              ) : key === 'free' ? (
                <span className="text-center text-sm text-ink-soft py-2">—</span>
              ) : (
                <button
                  onClick={() => handleUpgrade(key)}
                  disabled={loadingPlan === key}
                  className="rounded-lg bg-ink text-bg text-sm font-medium py-2 hover:bg-ink/90 transition disabled:opacity-50"
                >
                  {loadingPlan === key ? 'Upgrading…' : `Upgrade to ${plan.name}`}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <p className="font-mono text-xs text-ink-soft mt-6">
        Demo checkout — upgrades instantly without payment. Stripe integration point is documented in the backend README.
      </p>
    </div>
  );
}
