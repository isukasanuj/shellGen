const ENCODINGS = [
  { id: 'none',          label: 'None' },
  { id: 'base64',        label: 'Base64' },
  { id: 'urlencode',     label: 'URL Encode' },
  { id: 'double-url',    label: 'Double URL' },
  { id: 'hex',           label: 'Hex (\\x)' },
];

export default function ConfigPanel({ ip, setIp, port, setPort, encoding, setEncoding, rawMode, setRawMode }) {
  const shareURL = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('ip', ip);
    url.searchParams.set('port', port);
    navigator.clipboard.writeText(url.toString());
  };

  return (
    <aside className="config-panel">
      <div className="config-section">
        <label className="config-label">Your IP / LHOST</label>
        <input
          className="config-input"
          type="text"
          value={ip}
          onChange={e => setIp(e.target.value)}
          placeholder="10.10.10.10"
          spellCheck={false}
        />
      </div>

      <div className="config-section">
        <label className="config-label">Port / LPORT</label>
        <div className="port-row">
          <button className="port-btn" onClick={() => setPort(Math.max(1, Number(port) - 1))}>−</button>
          <input
            className="config-input port-input"
            type="number"
            min="1"
            max="65535"
            value={port}
            onChange={e => setPort(e.target.value)}
          />
          <button className="port-btn" onClick={() => setPort(Math.min(65535, Number(port) + 1))}>+</button>
        </div>
        <div className="port-presets">
          {[4444, 1337, 9001, 443, 80, 8080].map(p => (
            <button
              key={p}
              className={`preset-btn ${Number(port) === p ? 'active' : ''}`}
              onClick={() => setPort(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="config-section">
        <label className="config-label">Encoding</label>
        <div className="encoding-list">
          {ENCODINGS.map(e => (
            <button
              key={e.id}
              className={`encoding-btn ${encoding === e.id ? 'active' : ''}`}
              onClick={() => setEncoding(e.id)}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>

      <div className="config-section">
        <label className="config-label">Options</label>
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={rawMode}
            onChange={e => setRawMode(e.target.checked)}
          />
          <span>Raw mode (curl-able)</span>
        </label>
      </div>

      <div className="config-section">
        <button className="share-btn" onClick={shareURL} title="Copy shareable URL with current IP/port">
          🔗 Copy Shareable URL
        </button>
      </div>

      <div className="config-legend">
        <div className="legend-title">Detectability</div>
        <div className="legend-item"><span className="dot low" />Low</div>
        <div className="legend-item"><span className="dot medium" />Medium</div>
        <div className="legend-item"><span className="dot high" />High</div>
      </div>
    </aside>
  );
}
