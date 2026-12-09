import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import SafierrLogo from './SafierrLogo';
import { NAV_LINKS } from '../data/navigation';
import '../styles/Header.css';

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <a href="#top" className="site-brand">
          <SafierrLogo size={42} />
          <span className="site-brand__text">
            <span className="site-brand__name">SAFIERR</span>
            <span className="site-brand__sub">Syrian Academic Forum</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href="#program" className="btn btn--outline">
            Program
          </a>
          <a href="#academy" className="btn btn--primary">
            Participate
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={drawerOpen}
        >
          {drawerOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${drawerOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer__links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#academy"
          className="btn btn--primary"
          style={{ width: '100%' }}
          onClick={() => setDrawerOpen(false)}
        >
          Participate in SAFIERR
        </a>
      </div>
    </header>
  );
}
