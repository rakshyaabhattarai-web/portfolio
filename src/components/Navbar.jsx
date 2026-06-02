import React, { useState, useEffect } from "react";
import { PROFILE, NAV_LINKS } from "./Data";
import { GithubIcon, GitlabIcon, MoonIcon, SunIcon } from "./Icons";
import { useActiveSection } from "./Hooks";

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen]  = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 997,
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all 0.4s ease',
        padding: '0 clamp(20px, 5vw, 60px)',
        height: '70px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', background: 'var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', fontWeight: 500,
            color: 'var(--bg)', letterSpacing: '0.05em',
          }}>{PROFILE.initials}</div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <button key={l.label} className={`nav-link ${active === l.href.replace('#','') ? 'active' : ''}`}
              onClick={() => handleNav(l.href)}
              style={{ background: 'none', border: 'none', cursor: 'none', padding: '4px 0' }}>
              {l.label}
            </button>
          ))}
          <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" style={{ color: 'var(--muted)' }}><GithubIcon /></a>
          <a href={PROFILE.socials.gitlab} target="_blank" rel="noreferrer" style={{ color: 'var(--muted)' }}><GitlabIcon /></a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.7rem' }}>{theme === 'dark' ? <MoonIcon /> : <SunIcon />}</span>
            <div className={`theme-toggle ${theme === 'light' ? 'light' : ''}`} onClick={toggleTheme}>
              <div className="theme-toggle-knob" />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="hamburger-container">
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <button key={l.label} onClick={() => handleNav(l.href)} style={{ background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.5rem' }}>{l.label}</button>
        ))}
      </div>
    </>
  );
}

export default Navbar;