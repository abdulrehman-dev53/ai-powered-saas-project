import { useEffect, useState } from 'react';
import { templatesApi } from '../api/endpoints';
import { Icon } from '../components/Icon';

const CONTENT_TYPES = [
  { value: 'social-media-post', label: 'Social media post' },
  { value: 'advertisement-copy', label: 'Advertisement copy' },
  { value: 'product-description', label: 'Product description' },
  { value: 'blog-content', label: 'Blog content' },
  { value: 'email-copy', label: 'Email copy' }
];

const EMPTY_FORM = {
  name: '',
  contentType: 'social-media-post',
  tone: 'professional',
  language: 'English',
  length: 'medium',
  topicTemplate: '',
  brandVoice: ''
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    templatesApi.list().then((res) => setTemplates(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await templatesApi.create(form);
      setForm(EMPTY_FORM);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save template.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this template?')) return;
    await templatesApi.remove(id);
    load();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Reusable presets</p>
          <h1 className="font-display text-2xl font-semibold">Prompt templates</h1>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink text-bg text-sm font-medium px-4 py-2 hover:bg-ink/90 transition"
        >
          <Icon.Plus className="w-4 h-4" />
          New template
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="rounded-xl border border-border p-6 mb-6 space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Template name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Product Launch Post" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Content type</label>
              <select value={form.contentType} onChange={(e) => setForm({ ...form, contentType: e.target.value })} className="input">
                {CONTENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Tone</label>
              <input value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })} className="input" placeholder="enthusiastic" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Topic template</label>
            <textarea
              rows={2}
              value={form.topicTemplate}
              onChange={(e) => setForm({ ...form, topicTemplate: e.target.value })}
              className="input resize-none"
              placeholder="Launch announcement for [product name] highlighting [key feature]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Brand voice</label>
            <input value={form.brandVoice} onChange={(e) => setForm({ ...form, brandVoice: e.target.value })} className="input" placeholder="Energetic, bold" />
          </div>
          {error && <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{error}</div>}
          <div className="flex gap-2">
            <button type="submit" className="rounded-lg bg-amber text-ink text-sm font-medium px-4 py-2 hover:bg-amber-dark transition">Save template</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg text-sm font-medium px-4 py-2 text-ink-soft hover:bg-surface transition">Cancel</button>
          </div>
        </form>
      )}

      {loading && <p className="text-sm text-ink-soft">Loading…</p>}

      {!loading && templates.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm text-ink-soft">No templates yet. Save your go-to settings once and reuse them from the Generate page.</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((t) => (
          <div key={t._id} className="rounded-xl border border-border p-5 flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon.Bookmark className="w-4 h-4 text-amber shrink-0" />
                <h3 className="font-display font-semibold">{t.name}</h3>
              </div>
              <button onClick={() => handleDelete(t._id)} className="text-ink-soft hover:text-red transition p-1 -m-1">
                <Icon.Trash className="w-4 h-4" />
              </button>
            </div>
            {t.topicTemplate && <p className="text-sm text-ink-soft mb-3 line-clamp-2">{t.topicTemplate}</p>}
            <div className="mt-auto flex items-center gap-2 pt-3 border-t border-border flex-wrap">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft bg-surface px-2 py-0.5 rounded-full capitalize">
                {t.contentType.replace(/-/g, ' ')}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft bg-surface px-2 py-0.5 rounded-full capitalize">
                {t.tone}
              </span>
              <span className="font-mono text-xs text-ink-soft ml-auto">used {t.usageCount}×</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}