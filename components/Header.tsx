'use client';

import Link from 'next/link';
import { useStored, writeStored } from '@/lib/storage';
import { MERIDIAN_URL } from '@/content/site';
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
    <div className="announcement">Free online tools for developers and everyone else — <a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer"><b>meridianparagon.com ↗</b></a></div>
    <header className="topbar"><div className="wrap nav">
      <Link className="brand" href="/"><span className="brand-mark">S</span> SiliconCrown<span className="brand-dot">.</span></Link>
      <nav className={`navlinks ${menuOpen ? 'open' : ''}`}>
        <Link className="active" href="/">Home</Link><Link href="/#stories">Articles</Link><Link href="/#topics">Topics</Link><Link href="/about/">About</Link><a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">Free Tools ↗</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>⌕</button>
        <button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>{dark ? '☀' : '☾'}</button>
        <a className="subscribe-btn" href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon ↗</a>
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
    </div></header>
    {searchOpen && <div className="search-overlay" onClick={() => setSearchOpen(false)}><div className="search-box" onClick={(event) => event.stopPropagation()}><div className="search-top"><span className="search-placeholder">Search articles and topics…</span><button className="icon-btn" onClick={() => setSearchOpen(false)}>×</button></div><p className="search-hint">Browse the latest articles and topics below.</p><Link className="read-link" href="/#stories" onClick={() => setSearchOpen(false)}>Explore all articles ↗</Link></div></div>}
  </>;
}
