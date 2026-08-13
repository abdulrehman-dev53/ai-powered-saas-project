import { useState } from 'react';
import { authApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user, setUser } = useAuth();

  const [profileForm, setProfileForm] = useState({ name: user?.name || '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [pwLoading, setPwLoading] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileErr('');
    setProfileMsg('');
    setProfileLoading(true);
    try {
      const res = await authApi.updateProfile(profileForm);
      const updated = res.data.data;
      setUser(updated);
      localStorage.setItem('cp_user', JSON.stringify(updated));
      setProfileMsg('Profile updated.');
    } catch (err) {
      setProfileErr(err.response?.data?.message || 'Could not update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwErr('');
    setPwMsg('');

    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwErr('New passwords do not match.');
      return;
    }

    setPwLoading(true);
    try {
      await authApi.changePassword({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword
      });
      setPwMsg('Password updated.');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwErr(err.response?.data?.message || 'Could not change password.');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Account</p>
        <h1 className="font-display text-2xl font-semibold">Settings</h1>
      </header>

      <section className="rounded-xl border border-border p-6 mb-6">
        <h2 className="font-display font-semibold mb-4">Profile</h2>
        <form onSubmit={handleProfileSubmit} className="space-y-4 max-w-sm">
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Full name</label>
            <input
              value={profileForm.name}
              onChange={(e) => setProfileForm({ name: e.target.value })}
              className="input"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Email</label>
            <input value={user?.email || ''} disabled className="input opacity-60 cursor-not-allowed" />
          </div>

          {profileErr && <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{profileErr}</div>}
          {profileMsg && <div className="rounded-lg bg-teal-soft text-teal text-sm px-3.5 py-2.5">{profileMsg}</div>}

          <button
            type="submit"
            disabled={profileLoading}
            className="rounded-lg bg-ink text-bg text-sm font-medium px-4 py-2 hover:bg-ink/90 transition disabled:opacity-50"
          >
            {profileLoading ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-border p-6">
        <h2 className="font-display font-semibold mb-4">Change password</h2>
        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-sm">
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Current password</label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              className="input"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">New password</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              className="input"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Confirm new password</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwForm.confirmPassword}
              onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
              className="input"
            />
          </div>

          {pwErr && <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{pwErr}</div>}
          {pwMsg && <div className="rounded-lg bg-teal-soft text-teal text-sm px-3.5 py-2.5">{pwMsg}</div>}

          <button
            type="submit"
            disabled={pwLoading}
            className="rounded-lg bg-ink text-bg text-sm font-medium px-4 py-2 hover:bg-ink/90 transition disabled:opacity-50"
          >
            {pwLoading ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </section>
    </div>
  );
}