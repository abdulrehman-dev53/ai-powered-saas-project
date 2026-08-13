import { useEffect, useState } from 'react';
import { generationsApi } from '../api/endpoints';
import { Icon } from '../components/Icon';

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);

  const load = () => {
    setLoading(true);
    const params = {};
    if (filter === 'favorites') params.favorite = true;
    if (search.trim()) params.search = search.trim();
    generationsApi.list(params).then((res) => setItems(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, [filter]);

  // Debounce search-as-you-type
  useEffect(() => {
    const timeout = setTimeout(load, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const toggleFavorite = async (id) => {
    await generationsApi.toggleFavorite(id);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this generation?')) return;
    await generationsApi.remove(id);
    load();
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await generationsApi.export();
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/csv' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'contentpilot-generations.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Could not export right now.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft mb-1">Log</p>
          <h1 className="font-display text-2xl font-semibold">History</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 bg-surface rounded-lg p-1">
            {['all', 'favorites'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition ${
                  filter === f ? 'bg-bg shadow-sm' : 'text-ink-soft'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border text-sm font-medium px-3 py-1.5 hover:bg-surface transition disabled:opacity-50"
          >
            <Icon.Download className="w-4 h-4" />
            {exporting ? 'Exporting…' : 'Export CSV'}
          </button>
        </div>
      </header>

      <div className="relative mb-6">
        <Icon.Search className="w-4 h-4 text-ink-soft absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by topic or content…"
          className="input pl-9"
        />
      </div>

      {loading && <p className="text-sm text-ink-soft">Loading…</p>}

      {!loading && items.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-sm text-ink-soft">
            {search ? 'No generations match your search.' : 'Nothing here yet. Generated content will appear as a log entry.'}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {items.map((g) => (
          <div key={g._id} className="rounded-xl border border-border p-5">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft bg-surface px-2 py-0.5 rounded-full capitalize">
                  {g.contentType.replace(/-/g, ' ')}
                </span>
                <p className="text-sm text-ink-soft mt-1.5">{g.topic}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleFavorite(g._id)}
                  className={`p-1.5 rounded-md transition ${g.isFavorite ? 'text-amber' : 'text-ink-soft hover:text-amber'}`}
                >
                  <Icon.Star className="w-4 h-4" fill={g.isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={g.isFavorite ? 0 : 1.4} />
                </button>
                <button onClick={() => handleDelete(g._id)} className="p-1.5 rounded-md text-ink-soft hover:text-red transition">
                  <Icon.Trash className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{g.result}</p>
            <p className="font-mono text-[11px] text-ink-soft mt-3">
              {new Date(g.createdAt).toLocaleString()} · {g.tone} · {g.provider}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}