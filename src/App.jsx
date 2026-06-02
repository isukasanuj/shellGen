import { useState, useEffect, useMemo, useCallback } from 'react';
import Header       from './components/Header.jsx';
import Sidebar      from './components/Sidebar.jsx';
import FilterBar    from './components/FilterBar.jsx';
import ShellCard    from './components/ShellCard.jsx';
import MsfCard      from './components/MsfCard.jsx';
import WebShellCard from './components/WebShellCard.jsx';
import ListenerCard from './components/ListenerCard.jsx';
import TtyCard      from './components/TtyCard.jsx';
import { ToastContainer, useToast, toast } from './components/Toast.jsx';
import { SHELLS }      from './data/shells.js';
import { WEBSHELLS }   from './data/webshells.js';
import { MSFVENOM }    from './data/msfvenom.js';
import { LISTENERS }   from './data/listeners.js';
import { TTY_UPGRADES } from './data/tty.js';

function ls(k, fb)  { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } }
function lss(k, v)  { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

const urlP = new URLSearchParams(window.location.search);

export default function App() {
  const { toasts } = useToast();

  const [ip,          setIpRaw]   = useState(urlP.get('ip')   || ls('sg_ip',   '10.10.10.10'));
  const [port,        setPortRaw] = useState(urlP.get('port') || ls('sg_port', 4444));
  const [encoding,    setEncoding]    = useState('none');
  const [theme,       setThemeRaw]    = useState(ls('sg_theme', 'dark'));
  const [category,    setCategory]    = useState('reverse');
  const [osFilter,    setOsFilter]    = useState('any');
  const [toolFilter,  setToolFilter]  = useState('any');
  const [search,      setSearch]      = useState('');
  const [favorites,   setFavorites]   = useState(() => ls('sg_favs', []));
  const [showFavsOnly, setShowFavsOnly] = useState(false);

  const setIp    = v => { setIpRaw(v);   lss('sg_ip',   v); };
  const setPort  = v => { setPortRaw(v); lss('sg_port', v); };
  const setTheme = v => { setThemeRaw(v); lss('sg_theme', v); };

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  useEffect(() => {
    window.__exportFavs = () => {
      const favShells = SHELLS.filter(s => favorites.includes(s.id));
      if (!favShells.length) { toast('No favorites to export', 'info'); return; }
      const text = favShells.map(s => {
        const p = typeof s.payload === 'function' ? s.payload(ip, port) : s.payload;
        return `# ${s.name}\n${p}`;
      }).join('\n\n');
      const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(new Blob([text], { type: 'text/plain' })),
        download: `shellgen-${ip}-${port}.txt`,
      });
      a.click(); URL.revokeObjectURL(a.href);
      toast('Favorites exported');
    };
  }, [favorites, ip, port]);

  const toggleFav = useCallback(id => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      lss('sg_favs', next); return next;
    });
  }, []);

  const handleCopy = useCallback((id, name) => {}, []);

  const filteredShells = useMemo(() => {
    let items = SHELLS.filter(s => s.category === category);
    if (osFilter !== 'any')   items = items.filter(s => s.os?.includes(osFilter));
    if (toolFilter !== 'any') items = items.filter(s => s.tags?.some(t =>
      toolFilter === 'netcat' ? (t === 'netcat' || t === 'nc') : t === toolFilter
    ));
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.description?.toLowerCase().includes(q) ||
        s.tags?.some(t => t.includes(q))
      );
    }
    if (showFavsOnly) items = items.filter(s => favorites.includes(s.id));
    return items;
  }, [category, osFilter, toolFilter, search, favorites, showFavsOnly]);

  const filteredMsf = useMemo(() => {
    let items = MSFVENOM;
    if (osFilter !== 'any') items = items.filter(m => m.os?.includes(osFilter));
    if (search) { const q = search.toLowerCase(); items = items.filter(m => m.name.toLowerCase().includes(q) || m.description?.toLowerCase().includes(q)); }
    if (showFavsOnly) items = items.filter(m => favorites.includes(m.id));
    return items;
  }, [osFilter, search, favorites, showFavsOnly]);

  const filteredWeb = useMemo(() => {
    let items = WEBSHELLS;
    if (search) { const q = search.toLowerCase(); items = items.filter(w => w.name.toLowerCase().includes(q) || w.language.includes(q)); }
    if (showFavsOnly) items = items.filter(w => favorites.includes(w.id));
    return items;
  }, [search, favorites, showFavsOnly]);

  const filteredTty = useMemo(() => {
    let items = TTY_UPGRADES;
    if (osFilter !== 'any') items = items.filter(t => t.os?.includes(osFilter));
    if (search) { const q = search.toLowerCase(); items = items.filter(t => t.name.toLowerCase().includes(q)); }
    return items;
  }, [osFilter, search]);

  const showTools = category === 'reverse' || category === 'bind';
  const count = showTools ? filteredShells.length
    : category === 'msf'       ? filteredMsf.length
    : category === 'web'       ? filteredWeb.length
    : category === 'listeners' ? LISTENERS.length
    : filteredTty.length;

  return (
    <>
      <Header
        theme={theme} setTheme={setTheme}
        showFavsOnly={showFavsOnly} setShowFavsOnly={setShowFavsOnly}
        favCount={favorites.length}
      />

      <div className="layout">
        <Sidebar
          ip={ip} setIp={setIp}
          port={port} setPort={setPort}
          encoding={encoding} setEncoding={setEncoding}
          category={category} setCategory={setCategory}
          osFilter={osFilter} setOsFilter={setOsFilter}
        />

        <div className="main-col">
          <FilterBar
            toolFilter={toolFilter} setToolFilter={setToolFilter}
            search={search} setSearch={setSearch}
            count={count} showTools={showTools}
          />

          <div className="shell-list">
            {(showTools) && filteredShells.map(s => (
              <ShellCard key={s.id} shell={s} ip={ip} port={port} encoding={encoding}
                isFav={favorites.includes(s.id)} onFav={toggleFav} onCopy={handleCopy} />
            ))}
            {category === 'web' && filteredWeb.map(w => (
              <WebShellCard key={w.id} shell={w}
                isFav={favorites.includes(w.id)} onFav={toggleFav} onCopy={handleCopy} />
            ))}
            {category === 'msf' && filteredMsf.map(m => (
              <MsfCard key={m.id} payload={m} ip={ip} port={port}
                isFav={favorites.includes(m.id)} onFav={toggleFav} onCopy={handleCopy} />
            ))}
            {category === 'listeners' && LISTENERS.map(l => (
              <ListenerCard key={l.id} listener={l} port={port} onCopy={handleCopy} />
            ))}
            {category === 'tty' && filteredTty.map(t => (
              <TtyCard key={t.id} technique={t} />
            ))}

            {count === 0 && (
              <div className="empty-state">
                <p className="empty-ico">🔍</p>
                <p>No shells found — try a different filter or search term.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </>
  );
}
