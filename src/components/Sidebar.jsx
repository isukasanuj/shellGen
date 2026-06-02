import { useState } from 'react';

const ENCODINGS = [
  { id: 'none',       label: 'None' },
  { id: 'base64',     label: 'Base64' },
  { id: 'urlencode',  label: 'URL encode' },
  { id: 'double-url', label: 'Double URL' },
  { id: 'hex',        label: 'Hex (\\x)' },
];

const CATEGORIES = [
  { id: 'reverse',   icon: '←', label: 'Reverse Shells' },
  { id: 'bind',      icon: '→', label: 'Bind Shells' },
  { id: 'web',       icon: '#', label: 'Web Shells' },
  { id: 'msf',       icon: '⚡', label: 'MSFvenom' },
  { id: 'listeners', icon: '◎', label: 'Listeners' },
  { id: 'tty',       icon: '$', label: 'TTY Upgrade' },
];

const OS_FILTERS = [
  { id: 'any',     label: 'Any OS' },
  { id: 'linux',   label: '🐧  Linux' },
  { id: 'windows', label: '🪟  Windows' },
  { id: 'macos',   label: '🍎  macOS' },
  { id: 'android', label: '🤖  Android' },
];

const PORT_PRESETS = [4444, 1337, 443, 80, 8080, 9001];

export default function Sidebar({
  ip, setIp, port, setPort,
  encoding, setEncoding,
  category, setCategory,
  osFilter, setOsFilter,
}) {
  const [showPresets, setShowPresets] = useState(false);

  return (
    <aside className="sidebar">

      {/* ── Connection ─────────────────────────────── */}
      <section className="sb-section">
        <p className="sb-label">LHOST</p>
        <input
          className="sb-input"
          value={ip}
          onChange={e => setIp(e.target.value)}
          placeholder="10.10.10.10"
          spellCheck={false}
        />
      </section>

      <section className="sb-section">
        <p className="sb-label">LPORT</p>
        <div className="port-wrap">
          <button className="port-step" onClick={() => setPort(Math.max(1, Number(port) - 1))}>−</button>
          <input
            className="sb-input port-num"
            type="number"
            min="1" max="65535"
            value={port}
            onChange={e => setPort(e.target.value)}
          />
          <button className="port-step" onClick={() => setPort(Math.min(65535, Number(port) + 1))}>+</button>
        </div>
        <button className="presets-toggle" onClick={() => setShowPresets(v => !v)}>
          {showPresets ? '▲' : '▼'} Common ports
        </button>
        {showPresets && (
          <div className="preset-grid">
            {PORT_PRESETS.map(p => (
              <button
                key={p}
                className={`preset-chip ${Number(port) === p ? 'on' : ''}`}
                onClick={() => setPort(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="sb-divider" />

      {/* ── Encoding ───────────────────────────────── */}
      <section className="sb-section">
        <p className="sb-label">Encoding</p>
        <div className="enc-list">
          {ENCODINGS.map(e => (
            <label key={e.id} className="enc-row">
              <input
                type="radio"
                name="encoding"
                checked={encoding === e.id}
                onChange={() => setEncoding(e.id)}
              />
              <span>{e.label}</span>
            </label>
          ))}
        </div>
      </section>

      <div className="sb-divider" />

      {/* ── Category ───────────────────────────────── */}
      <section className="sb-section">
        <p className="sb-label">Category</p>
        <nav className="cat-nav">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`cat-item ${category === c.id ? 'on' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              <span className="cat-icon">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </nav>
      </section>

      <div className="sb-divider" />

      {/* ── OS Filter ──────────────────────────────── */}
      <section className="sb-section">
        <p className="sb-label">Target OS</p>
        <nav className="os-nav">
          {OS_FILTERS.map(o => (
            <button
              key={o.id}
              className={`os-item ${osFilter === o.id ? 'on' : ''}`}
              onClick={() => setOsFilter(o.id)}
            >
              {o.label}
            </button>
          ))}
        </nav>
      </section>

      {/* ── Legend ─────────────────────────────────── */}
      <div className="sb-divider" />
      <section className="sb-section legend">
        <p className="sb-label">Detectability</p>
        <div className="legend-row"><span className="leg-dot low" /> Low</div>
        <div className="legend-row"><span className="leg-dot mid" /> Medium</div>
        <div className="legend-row"><span className="leg-dot hi"  /> High</div>
      </section>

    </aside>
  );
}
