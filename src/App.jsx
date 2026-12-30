import { useMemo, useState } from 'react';
import { Search, Heart, Download, ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';

const idols = [
  { name: 'Jungkook', group: 'BTS', tag: 'Golden maknae', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900' },
  { name: 'Jennie', group: 'BLACKPINK', tag: 'Human Chanel', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900' },
  { name: 'Felix', group: 'Stray Kids', tag: 'Sunshine', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900' },
  { name: 'Wonyoung', group: 'IVE', tag: 'It girl', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900' },
  { name: 'Mingyu', group: 'SEVENTEEN', tag: 'Visual', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900' },
  { name: 'Karina', group: 'aespa', tag: 'AI visual', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900' },
  { name: 'Yeonjun', group: 'TXT', tag: 'All-rounder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900' },
  { name: 'Sana', group: 'TWICE', tag: 'Shy shy shy', image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=900' }
];
const groups = ['All', 'BTS', 'BLACKPINK', 'Stray Kids', 'IVE', 'SEVENTEEN', 'aespa', 'TXT', 'TWICE'];

export default function App() {
  const [group, setGroup] = useState('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const [menu, setMenu] = useState(false);
  const visible = useMemo(() => idols.filter(idol =>
    (onlySaved ? saved.includes(idol.name) : group === 'All' || idol.group === group) &&
    (idol.name + ' ' + idol.group).toLowerCase().includes(query.toLowerCase())
  ), [group, query, saved, onlySaved]);
  const toggle = name => setSaved(items => items.includes(name) ? items.filter(item => item !== name) : [...items, name]);

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="BIASWALLS home"><span className="brand-mark">b.</span><span>biaswalls</span></a>
      <label className="search-box header-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search idols, groups..." aria-label="Search idols and groups"/></label>
      <nav className={menu ? 'nav-links nav-open' : 'nav-links'}>
        <a className={!onlySaved ? 'nav-active' : ''} href="#discover" onClick={() => { setOnlySaved(false); setMenu(false); }}>Discover</a>
        <button className={onlySaved ? 'nav-button nav-selected' : 'nav-button'} onClick={() => { setOnlySaved(value => !value); setGroup('All'); setMenu(false); }}><Heart size={16}/> Saved <span className="saved-count">{saved.length}</span></button>
      </nav>
      <button className="mobile-toggle" onClick={() => setMenu(value => !value)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero" id="discover">
        <div className="hero-content">
          <div className="hero-kicker"><Sparkles size={14}/> YOUR K-POP WALLPAPER SPACE</div>
          <h1>Your lockscreen.<br/><span>Your favourite people.</span></h1>
          <p>A little inspiration for the screen you look at every day.</p>
          <a className="hero-link" href="#idols">Explore the collection <ArrowUpRight size={16}/></a>
        </div>
        <div className="hero-side-note"><span>01 — 08</span><span>MADE FOR THE FANDOM</span></div>
      </section>

      <section className="archive-section" id="idols">
        <div className="section-heading">
          <div><span className="section-kicker">THE COLLECTION</span><h2>{onlySaved ? 'Your saved picks' : 'Find your bias.'}</h2><p>{onlySaved ? 'All your favourites, together in one place.' : 'Browse your favourite artists and discover a new wallpaper.'}</p></div>
          <span className="result-count">{String(visible.length).padStart(2, '0')} <small>RESULTS</small></span>
        </div>
        <div className="filter-row" aria-label="Filter by group">
          {groups.map(item => <button key={item} onClick={() => { setGroup(item); setOnlySaved(false); }} className={group === item && !onlySaved ? 'filter-chip active' : 'filter-chip'}>{item}</button>)}
        </div>
        {visible.length ? <div className="wallpaper-grid">
          {visible.map(idol => <article className="idol-card" key={idol.name}>
            <div className="idol-image-wrap"><img src={idol.image} alt={idol.name} loading="lazy"/>
              <button className={saved.includes(idol.name) ? 'save-btn is-saved' : 'save-btn'} onClick={() => toggle(idol.name)} aria-label={saved.includes(idol.name) ? 'Remove from saved' : 'Save idol'}><Heart size={17} fill={saved.includes(idol.name) ? 'currentColor' : 'none'}/></button>
              <button className="view-btn" onClick={() => window.open(idol.image, '_blank', 'noopener,noreferrer')}><Download size={14}/> View image</button>
            </div>
            <div className="idol-meta"><div><h3>{idol.name}</h3><p>{idol.group} <span>·</span> {idol.tag}</p></div><ArrowUpRight size={17}/></div>
          </article>)}
        </div> : <div className="empty-state"><h3>Nothing here yet</h3><p>Try another search or choose a different group.</p><button onClick={() => { setQuery(''); setGroup('All'); setOnlySaved(false); }}>Clear filters</button></div>}
      </section>
    </main>

    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">b.</span><span>biaswalls</span></a><span>Made with love for K-pop fans. <b>✦</b></span><span>© 2026 BIASWALLS</span></footer>
  </div>;
}
