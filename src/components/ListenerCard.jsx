import { useState } from 'react';
import { toast } from './Toast.jsx';

export default function ListenerCard({ listener, port, onCopy }) {
  const [copied, setCopied] = useState(false);
  const text = listener.payload(port);

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      onCopy(listener.id, listener.name);
      toast(`Copied — ${listener.name}`);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="card">
      <div className="card-top">
        <div className="card-left">
          <span className="card-name">{listener.name}</span>
        </div>
        <div className="card-right">
          <button className={`btn-copy ${copied ? 'copied' : ''}`} onClick={copy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {listener.description && <p className="card-desc">{listener.description}</p>}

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

      {listener.notes && <p className="notes-text">{listener.notes}</p>}
    </div>
  );
}
