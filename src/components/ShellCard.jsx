import { useState } from 'react';
import { toast } from './Toast.jsx';

function encode(payload, enc) {
  try {
    if (enc === 'base64')     return btoa(unescape(encodeURIComponent(payload)));
    if (enc === 'urlencode')  return encodeURIComponent(payload);
    if (enc === 'double-url') return encodeURIComponent(encodeURIComponent(payload));
    if (enc === 'hex')        return [...payload].map(c => `\\x${c.charCodeAt(0).toString(16).padStart(2,'0')}`).join('');
  } catch {}
  return payload;
}

const OS_ICON  = { linux:'🐧', windows:'🪟', macos:'🍎', android:'🤖' };
const DET_CLS  = { low:'dot-low', medium:'dot-mid', high:'dot-hi' };
const DET_TIP  = { low:'Low detectability', medium:'Medium detectability', high:'High detectability' };
const EXT_MAP  = { python:'py', powershell:'ps1', php:'php', ruby:'rb', perl:'pl', nodejs:'js', golang:'go' };

export default function ShellCard({ shell, ip, port, encoding, isFav, onFav, onCopy }) {
  const [notesOpen, setNotesOpen] = useState(false);
  const [copied,    setCopied]    = useState(false);

  const raw     = typeof shell.payload === 'function' ? shell.payload(ip, port) : shell.payload;
  const display = encode(raw, encoding);
  const bytes   = new Blob([display]).size;

  const copy = () => {
    navigator.clipboard.writeText(display).then(() => {
      setCopied(true);
      onCopy(shell.id, shell.name);
      toast(`Copied — ${shell.name}`);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const download = () => {
    const ext  = shell.tags?.map(t => EXT_MAP[t]).find(Boolean) || 'sh';
    const blob = new Blob([raw], { type: 'text/plain' });
    const a    = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = `${shell.id}.${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast(`Downloaded ${shell.id}.${ext}`, 'info');
  };

  return (
    <div className={`card ${isFav ? 'card--fav' : ''}`}>

      {/* top row */}
      <div className="card-top">
        <div className="card-left">
          <span className="card-name">{shell.name}</span>
          <div className="card-meta">
            {shell.os?.map(o => <span key={o} title={o}>{OS_ICON[o]}</span>)}
            {shell.detectability && (
              <span className={`det-dot ${DET_CLS[shell.detectability]}`} title={DET_TIP[shell.detectability]} />
            )}
          </div>
        </div>
        <div className="card-right">
          <button className={`btn-fav ${isFav ? 'on' : ''}`} onClick={() => onFav(shell.id)} title="Favourite">★</button>
          <button className="btn-dl"  onClick={download}      title="Download">↓</button>
          <button className={`btn-copy ${copied ? 'copied' : ''}`} onClick={copy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* payload */}
      <div className="card-body">
        <textarea
          className="payload-ta"
          readOnly
          value={display}
          rows={Math.max(2, Math.min(8, display.split('\n').length + 1))}
          onClick={e => e.target.select()}
          spellCheck={false}
        />
        <span className="byte-tag">{bytes} B</span>
      </div>

      {/* notes */}
      {shell.notes && (
        <div className="card-notes">
          <button className="notes-toggle" onClick={() => setNotesOpen(v => !v)}>
            {notesOpen ? '▲ hide notes' : '▼ notes & usage'}
          </button>
          {notesOpen && <p className="notes-body">{shell.notes}</p>}
        </div>
      )}

    </div>
  );
}
