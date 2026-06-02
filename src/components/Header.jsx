const THEMES = ['dark', 'light', 'hacker'];
const THEME_ICON = { dark: '🌙', light: '☀️', hacker: '💀' };

export default function Header({ theme, setTheme, showFavsOnly, setShowFavsOnly, favCount }) {
  const cycle = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);

  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo-icon">🐚</span>
        <div className="logo-text-wrap">
          <span className="logo-text">ShellGen</span>
          <span className="logo-sub">Reverse Shell Generator</span>
        </div>
      </div>

      <div className="header-author">
        <img
          src="/isuk4-logo.svg"
          alt="isuk4 logo"
          className="author-logo"
        />
        <div className="author-text">
          <span className="author-handle">isuk4</span>
          <span className="author-tag">by the author</span>
        </div>
      </div>

      <div className="header-actions">
        <button
          className={`hdr-btn ${showFavsOnly ? 'hdr-btn-on' : ''}`}
          onClick={() => setShowFavsOnly(v => !v)}
          title="Toggle favorites only"
        >
          ★ Favorites {favCount > 0 && <span className="hdr-badge">{favCount}</span>}
        </button>

        {favCount > 0 && (
          <button className="hdr-btn" onClick={() => window.__exportFavs?.()} title="Export favorites as .txt">
            ↓ Export
          </button>
        )}

        <button className="hdr-btn icon-btn" onClick={cycle} title="Cycle theme">
          {THEME_ICON[theme]}
        </button>
      </div>
    </header>
  );
}
