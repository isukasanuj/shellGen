import { useState } from 'react';
import { toast } from './Toast.jsx';

const LANG_COLOR = {
  php:'#8892be', aspx:'#512bd4', java:'#f89820',
  python:'#3776ab', perl:'#39457e', cfml:'#e74c3c', javascript:'#c9a227',
};

export default function WebShellCard({ shell, isFav, onFav, onCopy }) {
  const [copied,    setCopied]    = useState(false);
  const [showUsage, setShowUsage] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(shell.payload).then(() => {
      setCopied(true);
      onCopy(shell.id, shell.name);
      toast(`Copied — ${shell.name}`);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const download = () => {
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([shell.payload], { type: 'text/plain' })),
      download: shell.filename,
    });
    a.click(); URL.revokeObjectURL(a.href);
    toast(`Downloaded ${shell.filename}`, 'info');
  };

  return (
    <div className={`card ${isFav ? 'card--fav' : ''}`}>
      <div className="card-top">
        <div className="card-left">
          <span className="card-name">{shell.name}</span>
          <div className="card-meta">
            <span className="lang-tag" style={{ background: LANG_COLOR[shell.language] || '#555' }}>
              {shell.language}
            </span>
            <code className="filename-tag">{shell.filename}</code>
          </div>
        </div>
        <div className="card-right">
          <button className={`btn-fav ${isFav ? 'on' : ''}`} onClick={() => onFav(shell.id)}>★</button>
          <button className="btn-dl" onClick={download} title="Download">↓</button>
          <button className={`btn-copy ${copied ? 'copied' : ''}`} onClick={copy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {shell.description && <p className="card-desc">{shell.description}</p>}

      <div className="card-body">
        <textarea
          className="payload-ta"
          readOnly
          value={shell.payload}
          rows={Math.max(3, Math.min(14, shell.payload.split('\n').length + 1))}
          onClick={e => e.target.select()}
          spellCheck={false}
        />
      </div>

      {shell.usage && (
        <div className="card-notes">
          <button className="notes-toggle" onClick={() => setShowUsage(v => !v)}>
            {showUsage ? '▲ hide usage' : '▼ usage'}
          </button>
          {showUsage && <p className="notes-body"><code style={{fontFamily:'JetBrains Mono,monospace',fontSize:'0.76rem'}}>{shell.usage}</code></p>}
        </div>
      )}
    </div>
  );
}
