'use client';

import Link from 'next/link';
import { useStored, writeStored } from '@/lib/storage';
import { useEffect, useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dark = useStored('siliconcrown-theme', 'light') === 'dark';
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  function toggleTheme() {
    writeStored('siliconcrown-theme', dark ? 'light' : 'dark');
  }

  return <>
    <div className="announcement">A little more signal, a little less noise. <b>Explore the SiliconCrown journal →</b></div>
    <header className="topbar"><div className="wrap nav">
      <Link className="brand" href="/"><span className="brand-mark">S</span> SiliconCrown<span className="brand-dot">.</span></Link>
      <nav className={`navlinks ${menuOpen ? 'open' : ''}`}>
        <Link className="active" href="/">Home</Link><Link href="/#stories">Stories</Link><Link href="/#topics">Topics</Link><Link href="/#about">About</Link><Link href="/#newsletter">Newsletter</Link><a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">Free Tools ↗</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>⌕</button>
        <button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>{dark ? '☀' : '☾'}</button>
        <Link className="subscribe-btn" href="/#newsletter">Subscribe ↗</Link>
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
    </div></header>
    {searchOpen && <div className="search-overlay" onClick={() => setSearchOpen(false)}><div className="search-box" onClick={(event) => event.stopPropagation()}><div className="search-top"><span className="search-placeholder">Search stories, topics and ideas…</span><button className="icon-btn" onClick={() => setSearchOpen(false)}>×</button></div><p className="search-hint">Search is available on the homepage. Browse the latest stories below.</p><Link className="read-link" href="/#stories" onClick={() => setSearchOpen(false)}>Explore all stories ↗</Link></div></div>}
  </>;
}
