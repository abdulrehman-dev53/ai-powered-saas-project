import { useEffect, useState } from 'react';
import { aiApi, projectsApi, templatesApi } from '../api/endpoints';
import { Icon } from '../components/Icon';

const CONTENT_TYPES = [
  { value: 'social-media-post', label: 'Social media post' },
  { value: 'advertisement-copy', label: 'Advertisement copy' },
  { value: 'product-description', label: 'Product description' },
  { value: 'blog-content', label: 'Blog content' },
  { value: 'email-copy', label: 'Email copy' }
];

const TONES = ['professional', 'casual', 'friendly', 'persuasive', 'humorous', 'formal', 'enthusiastic'];
const LENGTHS = ['short', 'medium', 'long'];
const VARIATION_OPTIONS = [1, 2, 3];

export default function GeneratePage() {
  const [projects, setProjects] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState({
    contentType: 'social-media-post',
    topic: '',
    tone: 'professional',
    language: 'English',
    length: 'medium',
    projectId: '',
    templateId: '',
    variations: 1
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    projectsApi.list().then((res) => setProjects(res.data.data)).catch(() => {});
    templatesApi.list().then((res) => setTemplates(res.data.data)).catch(() => {});
  }, []);

  const applyTemplate = (templateId) => {
    setForm((f) => ({ ...f, templateId }));
    const t = templates.find((tpl) => tpl._id === templateId);
    if (t) {
      setForm((f) => ({
        ...f,
        templateId,
        contentType: t.contentType,
        tone: t.tone || f.tone,
        language: t.language || f.language,
        length: t.length || f.length,
        topic: f.topic || t.topicTemplate || ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.topic.trim()) return;
    setError('');
    setLoading(true);
    setResults(null);
    try {
      const payload = { ...form };
      if (!payload.projectId) delete payload.projectId;
      if (!payload.templateId) delete payload.templateId;
      const res = await aiApi.generate(payload);
      const data = Array.isArray(res.data.data) ? res.data.data : [res.data.data];
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Generation failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">New generation</p>
        <h1 className="font-display text-2xl font-semibold">File a flight plan</h1>
        <p className="text-ink-soft text-sm mt-1">Set your route — topic, tone, length — and ContentPilot drafts the copy.</p>
      </header>

      <div className="rounded-2xl border border-border overflow-hidden flex flex-col lg:flex-row bg-bg">
        {/* Flight plan (inputs) */}
        <form onSubmit={handleSubmit} className="lg:w-[380px] shrink-0 p-6 space-y-5">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">Flight plan</span>
            <Icon.Generate className="w-4 h-4 text-amber" />
          </div>

          {templates.length > 0 && (
            <Field label="Start from a template (optional)">
              <select
                value={form.templateId}
                onChange={(e) => applyTemplate(e.target.value)}
                className="input"
              >
                <option value="">No template</option>
                {templates.map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
            </Field>
          )}

          <Field label="Content type">
            <select
              value={form.contentType}
              onChange={(e) => setForm({ ...form, contentType: e.target.value })}
              className="input"
            >
              {CONTENT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </Field>

          <Field label="Topic">
            <textarea
              required
              rows={3}
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="e.g. Summer sneaker collection launch"
              className="input resize-none"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Tone">
              <select
                value={form.tone}
                onChange={(e) => setForm({ ...form, tone: e.target.value })}
                className="input"
              >
                {TONES.map((t) => (
                  <option key={t} value={t} className="capitalize">{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Length">
              <select
                value={form.length}
                onChange={(e) => setForm({ ...form, length: e.target.value })}
                className="input"
              >
                {LENGTHS.map((l) => (
                  <option key={l} value={l} className="capitalize">{l}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Language">
              <input
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Variations">
              <select
                value={form.variations}
                onChange={(e) => setForm({ ...form, variations: Number(e.target.value) })}
                className="input"
              >
                {VARIATION_OPTIONS.map((v) => (
                  <option key={v} value={v}>{v} {v === 1 ? 'draft' : 'drafts'}</option>
                ))}
              </select>
            </Field>
          </div>

          {projects.length > 0 && (
            <Field label="Project (optional)">
              <select
                value={form.projectId}
                onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                className="input"
              >
                <option value="">No project</option>
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>{p.name}</option>
                ))}
              </select>
            </Field>
          )}

          {error && (
            <div className="rounded-lg bg-red-soft text-red text-sm px-3.5 py-2.5">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-amber text-ink font-medium py-2.5 text-sm hover:bg-amber-dark transition disabled:opacity-50"
          >
            {loading ? 'Generating…' : `Generate ${form.variations > 1 ? `${form.variations} drafts` : 'content'}`}
          </button>
        </form>

        {/* Generated content */}
        <div className="perforated flex-1 p-6 pt-8 lg:pt-6 bg-surface min-h-[420px]">
          <div className="flex items-center justify-between mb-4 lg:pl-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">Generated content</span>
            {results && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal bg-teal-soft px-2 py-0.5 rounded-full">
                {results[0].provider}
              </span>
            )}
          </div>

          <div className="lg:pl-4">
            {!results && !loading && (
              <p className="text-ink-soft text-sm mt-8">
                Your generated content will land here once the flight plan is submitted.
              </p>
            )}

            {loading && (
              <div className="space-y-2 mt-2 animate-pulse">
                <div className="h-3.5 bg-surface-2 rounded w-5/6" />
                <div className="h-3.5 bg-surface-2 rounded w-full" />
                <div className="h-3.5 bg-surface-2 rounded w-2/3" />
              </div>
            )}

            {results && results.length === 1 && (
              <div className="whitespace-pre-wrap text-[15px] leading-relaxed font-sans mt-1">
                {results[0].result}
              </div>
            )}

            {results && results.length > 1 && (
              <div className="space-y-4 mt-1">
                {results.map((r, i) => (
                  <div key={r._id || i} className="rounded-lg border border-border bg-bg p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft mb-2">Draft {i + 1}</p>
                    <div className="whitespace-pre-wrap text-[15px] leading-relaxed">{r.result}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-ink-soft mb-1.5">{label}</span>
      {children}
    </label>
  );
}