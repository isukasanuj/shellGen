import { useState } from 'react';
import { toast } from './Toast.jsx';

const OS_ICON = { linux:'🐧', windows:'🪟', macos:'🍎', android:'🤖' };

export default function MsfCard({ payload, ip, port, isFav, onFav, onCopy }) {
  const [tab,    setTab]    = useState('gen');
  const [copied, setCopied] = useState(false);

  const text = tab === 'gen'
    ? payload.payload(ip, port)
    : tab === 'handler'
    ? payload.handler(ip, port)
    : (payload.postExploit || '');

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      onCopy(payload.id, payload.name);
      toast(`Copied — ${payload.name}`);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className={`card ${isFav ? 'card--fav' : ''}`}>
      <div className="card-top">
        <div className="card-left">
          <span className="card-name">{payload.name}</span>
          <div className="card-meta">
            {payload.os?.map(o => <span key={o} title={o}>{OS_ICON[o]}</span>)}
            <span className={`type-tag ${payload.type}`}>{payload.type}</span>
          </div>
        </div>
        <div className="card-right">
          <button className={`btn-fav ${isFav ? 'on' : ''}`} onClick={() => onFav(payload.id)}>★</button>
          <button className={`btn-copy ${copied ? 'copied' : ''}`} onClick={copy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {payload.description && <p className="card-desc">{payload.description}</p>}

      <div className="msf-tabs">
        {[['gen','msfvenom'],['handler','MSF handler'],['post','Post-exploit']].map(([id, label]) => (
          <button key={id} className={`msf-tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="card-body">
        <textarea
          className="payload-ta"
          readOnly
          value={text}
          rows={Math.max(2, Math.min(8, text.split('\n').length + 1))}
          onClick={e => e.target.select()}
          spellCheck={false}
        />
      </div>

      {payload.notes && <p className="notes-text">{payload.notes}</p>}
    </div>
  );
}
