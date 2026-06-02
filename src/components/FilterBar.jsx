import { useEffect, useRef } from 'react';

const TOOLS = [
  { id: 'any',        label: 'All tools' },
  { id: 'bash',       label: 'bash' },
  { id: 'python',     label: 'python' },
  { id: 'netcat',     label: 'nc' },
  { id: 'ncat',       label: 'ncat' },
  { id: 'socat',      label: 'socat' },
  { id: 'php',        label: 'php' },
  { id: 'perl',       label: 'perl' },
  { id: 'ruby',       label: 'ruby' },
  { id: 'nodejs',     label: 'node' },
  { id: 'powershell', label: 'powershell' },
  { id: 'openssl',    label: 'openssl' },
];

export default function FilterBar({ toolFilter, setToolFilter, search, setSearch, count, showTools }) {
  const ref = useRef(null);

  useEffect(() => {
    const h = e => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); ref.current?.focus(); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div className="filter-bar">
      <div className="filter-inner">
        <div className="search-wrap">
          <svg className="search-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="6.5" cy="6.5" r="4.5"/><path d="m10.5 10.5 3 3"/>
          </svg>
          <input
            ref={ref}
            className="search-input"
            type="text"
            placeholder="Search payloads… (Ctrl K)"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        {showTools && (
          <div className="tool-row">
            {TOOLS.map(t => (
              <button
                key={t.id}
                className={`tool-chip ${toolFilter === t.id ? 'on' : ''}`}
                onClick={() => setToolFilter(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        <span className="count-badge">{count} shells</span>
      </div>
    </div>
  );
}
