import { useEffect, useState } from 'react';
import { projectsApi } from '../api/endpoints';
import { Icon } from '../components/Icon';

const CATEGORIES = ['social-media', 'advertisement', 'e-commerce', 'blog', 'email-marketing', 'branding', 'other'];

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', category: 'other', brandVoice: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    projectsApi.list().then((res) => setProjects(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await projectsApi.create(form);
      setForm({ name: '', description: '', category: 'other', brandVoice: '' });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create project.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project and all its generations?')) return;
    await projectsApi.remove(id);
    load();
  };

  return (
    <div className="p-8 max-w-5xl">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Workspace</p>
          <h1 className="font-display text-2xl font-semibold">Projects</h1>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink text-bg text-sm font-medium px-4 py-2 hover:bg-ink/90 transition"
        >
          <Icon.Plus className="w-4 h-4" />
          New project
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="rounded-xl border border-border p-6 mb-6 space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Summer Sneaker Launch" />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" placeholder="What this project is for" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c.replace(/-/g, ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Brand voice</label>
              <input value={form.brandVoice} onChange={(e) => setForm({ ...form, brandVoice: e.target.value })} className="input" placeholder="Energetic, bold" />
            </div>
          </div>
          {error && <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{error}</div>}
          <div className="flex gap-2">
            <button type="submit" className="rounded-lg bg-amber text-ink text-sm font-medium px-4 py-2 hover:bg-amber-dark transition">Create project</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg text-sm font-medium px-4 py-2 text-ink-soft hover:bg-surface transition">Cancel</button>
          </div>
        </form>
      )}

      {loading && <p className="text-sm text-ink-soft">Loading…</p>}

      {!loading && projects.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm text-ink-soft">No projects yet. Create one to organize your generations by brand or campaign.</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p._id} className="rounded-xl border border-border p-5 flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-display font-semibold">{p.name}</h3>
              <button onClick={() => handleDelete(p._id)} className="text-ink-soft hover:text-red transition p-1 -m-1">
                <Icon.Trash className="w-4 h-4" />
              </button>
            </div>
            {p.description && <p className="text-sm text-ink-soft mb-3 line-clamp-2">{p.description}</p>}
            <div className="mt-auto flex items-center justify-between pt-3 border-t border-border">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft bg-surface px-2 py-0.5 rounded-full capitalize">
                {p.category.replace(/-/g, ' ')}
              </span>
              <span className="font-mono text-xs text-ink-soft">{p.generationsCount} generations</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
