import { useState } from 'react';
import { toast } from './Toast.jsx';

const OS_ICON = { linux:'🐧', macos:'🍎' };

export default function TtyCard({ technique }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const copy = (text, idx) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx);
      toast(`Copied step ${idx + 1}`);
      setTimeout(() => setCopiedIdx(null), 1800);
    });
  };

  return (
    <div className="card">
      <div className="card-top">
        <div className="card-left">
          <span className="card-name">{technique.name}</span>
          <div className="card-meta">
            {technique.os?.map(o => <span key={o} title={o}>{OS_ICON[o]}</span>)}
          </div>
        </div>
      </div>

      {technique.description && <p className="card-desc">{technique.description}</p>}

      <div className="tty-steps">
        {technique.steps.map((step, i) => (
          <div key={i} className="tty-step">
            <div className="step-head">
              <span className="step-num">{i + 1}</span>
              <span className="step-label">{step.label}</span>
              {step.cmd && (
                <button
                  className={`btn-copy ${copiedIdx === i ? 'copied' : ''}`}
                  style={{ height: '24px', padding: '0 10px', fontSize: '0.68rem' }}
                  onClick={() => copy(step.cmd, i)}
                >
                  {copiedIdx === i ? '✓' : 'Copy'}
                </button>
              )}
            </div>
            {step.cmd && (
              <div className="card-body" style={{ padding: '6px 14px' }}>
                <textarea
                  className="payload-ta"
                  readOnly
                  value={step.cmd}
                  rows={step.cmd.split('\n').length}
                  onClick={e => e.target.select()}
                  spellCheck={false}
                  style={{ fontSize: '0.78rem' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {technique.notes && <p className="notes-text">{technique.notes}</p>}
    </div>
  );
}
