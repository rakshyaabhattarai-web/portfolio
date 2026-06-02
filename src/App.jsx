import React, { useState, useEffect, useRef } from "react";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #080808;
      --bg2:       #111111;
      --bg3:       #1a1a1a;
      --surface:   #161616;
      --border:    rgba(200,169,110,0.18);
      --text:      #F0EBE1;
      --muted:     #8a8577;
      --gold:      #C8A96E;
      --gold2:     #e6c88a;
      --white:     #ffffff;
      --nav-bg:    rgba(8,8,8,0.92);
      --card-bg:   #111111;
      --input-bg:  #1a1a1a;
      --shadow:    0 8px 40px rgba(0,0,0,0.6);
    }

    [data-theme="light"] {
      --bg:        #F5F2EC;
      --bg2:       #EDEAE3;
      --bg3:       #E5E1D8;
      --surface:   #ffffff;
      --border:    rgba(180,140,70,0.25);
      --text:      #1a1814;
      --muted:     #7a7060;
      --gold:      #A07840;
      --gold2:     #C8A050;
      --white:     #1a1814;
      --nav-bg:    rgba(245,242,236,0.95);
      --card-bg:   #ffffff;
      --input-bg:  #EDEAE3;
      --shadow:    0 8px 40px rgba(0,0,0,0.12);
    }

    html { scroll-behavior: smooth; font-size: 16px; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      font-weight: 300;
      line-height: 1.6;
      overflow-x: hidden;
      transition: background-color 0.4s ease, color 0.4s ease;
    }

    ::selection { background: var(--gold); color: var(--bg); }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

    .font-display { font-family: 'Cormorant Garamond', serif; }
    .font-mono    { font-family: 'DM Mono', monospace; }
    .font-body    { font-family: 'Outfit', sans-serif; }

    .grain::before {
      content: '';
      position: fixed;
      inset: -50%;
      width: 200%; height: 200%;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      opacity: 0.025;
      pointer-events: none;
      z-index: 9990;
    }

    @keyframes fadeUp   { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes barGrow  { from { width: 0; } to { width: var(--pct); } }
    @keyframes float    { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }

    .anim-fade-up { opacity:0; animation: fadeUp 0.7s ease forwards; }
    .anim-fade-in { opacity:0; animation: fadeIn 0.6s ease forwards; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.25s; }
    .delay-3 { animation-delay: 0.4s; }
    .delay-4 { animation-delay: 0.55s; }
    .delay-5 { animation-delay: 0.7s; }

    /* NAV */
    .nav-link {
      font-family: 'DM Mono', monospace;
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      position: relative;
      transition: color 0.3s;
      background: none; border: none; cursor: pointer; padding: 4px 0;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: var(--gold);
      transition: width 0.3s ease;
    }
    .nav-link:hover { color: var(--gold); }
    .nav-link:hover::after { width: 100%; }
    .nav-link.active { color: var(--gold); }
    .nav-link.active::after { width: 100%; }

    /* BUTTONS */
    .btn-gold {
      background: var(--gold);
      color: var(--bg);
      font-family: 'DM Mono', monospace;
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 14px 32px;
      border: none;
      cursor: pointer;
      transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn-gold:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 8px 30px rgba(200,169,110,0.35); }

    .btn-outline {
      background: transparent;
      color: var(--text);
      font-family: 'DM Mono', monospace;
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 13px 32px;
      border: 1px solid var(--border);
      cursor: pointer;
      transition: border-color 0.3s, color 0.3s, transform 0.2s;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn-outline:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }

    .section-label {
      font-family: 'DM Mono', monospace;
      font-size: 0.65rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--gold);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .section-label::before { content: ''; width: 32px; height: 1px; background: var(--gold); }

    .skill-bar-bg { background: var(--bg3); height: 3px; border-radius: 2px; overflow: hidden; }
    .skill-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--gold), var(--gold2));
      border-radius: 2px;
      width: 0;
      transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
    }
    .skill-bar-fill.animated { width: var(--pct); }

    .project-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      overflow: hidden;
      transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
      cursor: default;
    }
    .project-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
      border-color: var(--gold);
    }
    .card-overlay {
      position: relative; inset: 0;
      background: rgba(200,169,110,0.05);
      opacity: 0; transition: opacity 0.3s;
    }
    .project-card:hover .card-overlay { opacity: 1; }

    .social-link {
      color: var(--muted);
      transition: color 0.3s, transform 0.3s;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }
    .social-link:hover { color: var(--gold); transform: translateX(4px); }

    .theme-toggle {
      width: 44px; height: 24px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 12px;
      position: relative;
      cursor: pointer;
      transition: background 0.3s, border-color 0.3s;
      flex-shrink: 0;
    }
    .theme-toggle.light { background: var(--gold); border-color: var(--gold); }
    .theme-toggle-knob {
      width: 18px; height: 18px;
      background: var(--gold);
      border-radius: 50%;
      position: absolute;
      top: 2px; left: 2px;
      transition: transform 0.3s, background 0.3s;
    }
    .theme-toggle.light .theme-toggle-knob { transform: translateX(20px); background: var(--bg); }

    /* MOBILE MENU */
    .mobile-menu {
      position: fixed;
      inset: 0;
      background: var(--bg);
      z-index: 996;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 32px;
      transform: translateX(100%);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
    }
    .mobile-menu.open { transform: translateX(0); }

    .hamburger-bar {
      display: block;
      width: 22px; height: 1.5px;
      background: var(--text);
      transition: all 0.3s ease;
      transform-origin: center;
    }
    .hamburger.open .bar1 { transform: rotate(45deg) translate(4px, 4px); }
    .hamburger.open .bar2 { opacity: 0; transform: scaleX(0); }
    .hamburger.open .bar3 { transform: rotate(-45deg) translate(5px, -5px); }

    .form-input {
      width: 100%;
      background: var(--input-bg);
      border: 1px solid var(--border);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      font-size: 0.9rem;
      padding: 14px 18px;
      outline: none;
      transition: border-color 0.3s;
    }
    .form-input:focus { border-color: var(--gold); }
    .form-input::placeholder { color: var(--muted); }

    .degree-card { border-left: 2px solid var(--gold); padding-left: 20px; }
    .tech-pill {
      font-family: 'DM Mono', monospace;
      font-size: 0.62rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 10px;
      border: 1px solid var(--border);
      color: var(--muted);
      transition: all 0.3s;
      white-space: nowrap;
    }
    .tech-pill:hover { border-color: var(--gold); color: var(--gold); }

    .bg-grid {
      background-image: linear-gradient(var(--border) 1px, transparent 1px),
                        linear-gradient(90deg, var(--border) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    .success-msg {
      background: rgba(200,169,110,0.1);
      border: 1px solid var(--gold);
      padding: 16px 24px;
      font-family: 'DM Mono', monospace;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      color: var(--gold);
    }

    /* ===== RESPONSIVE ===== */

    /* Desktop nav hidden on mobile */
    @media (min-width: 769px) {
      .hamburger { display: none !important; }
      .desktop-nav { display: flex !important; }
      .mobile-only { display: none !important; }
    }
    @media (max-width: 768px) {
      .hamburger { display: flex !important; }
      .desktop-nav { display: none !important; }
      .desktop-only { display: none !important; }
    }

    /* Hero mobile */
    @media (max-width: 480px) {
      .hero-cta-wrap {
        flex-direction: column !important;
        gap: 12px !important;
      }
      .hero-cta-wrap .btn-gold,
      .hero-cta-wrap .btn-outline {
        width: 100% !important;
        padding: 16px 20px !important;
        justify-content: center !important;
      }
    }

    /* About grid */
    @media (max-width: 768px) {
      .about-grid {
        grid-template-columns: 1fr !important;
        gap: 32px !important;
      }
    }

    /* Skills grid */
    @media (max-width: 768px) {
      .skills-grid {
        grid-template-columns: 1fr !important;
        gap: 40px !important;
      }
      .specialties-grid {
        grid-template-columns: 1fr !important;
      }
    }

    /* Projects grid */
    @media (max-width: 600px) {
      .projects-grid {
        grid-template-columns: 1fr !important;
      }
    }

    /* Contact grid */
    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr !important;
        gap: 40px !important;
      }
      .contact-name-row {
        grid-template-columns: 1fr !important;
        gap: 16px !important;
      }
    }

    /* Footer */
    @media (max-width: 767px) {
      .footer-inner {
        flex-direction: column !important;
        align-items: center !important;
        gap: 20px !important;
      }
    }

    /* Section padding mobile */
    @media (max-width: 480px) {
      .section-pad {
        padding: 60px 20px !important;
      }
      .hero-pad {
        padding: 100px 20px 60px !important;
      }
    }

    .footer-name{
     text-align: start;
    }

    @media (max-width: 767px)
    .footer-name{
     text-align: center;
    }

  `}</style>
);

/* ============================================================ DATA */
const PROFILE = {
  name:      "RAKSHA BHATTARAI",
  initials:  "RB",
  role:      "Frontend Developer",
  bio:       "I'm a passionate Frontend Developer who transforms ideas into pixel-perfect, high-performance web experiences.",
  email:     "rakshabhattarai055@email.com",
  location:  "Kathmandu",
  available: true,
  degree: {
    title:    "Bachelor In Computer Applications",
    uni:      "Tribhuwan University",
    year:     "2019 – 2024",
    highlight:"Specialized in interface development, state optimization, and clean, scalable code deployment architectures.",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/raksha-bhattarai-39244b2a9/",
  },
  // CV ko lagi — आफ्नो actual hosted CV link राख्नुस् यहाँ
  cvUrl: "https://rakshabhattarai.com.np/cv/Raksha-Bhattarai-cv.pdf",
};

const NAV_LINKS = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
];

const SKILLS = [
  { name: "HTML5 Semantic",    pct: 96 },
  { name: "CSS3 / SCSS / BEM", pct: 93 },
  { name: "React / JSX",       pct: 88 },
  { name: "JavaScript (ES6+)", pct: 90 },
  { name: "Tailwind CSS",      pct: 82 },
  { name: "WordPress Dev",     pct: 85 },
  { name: "Git / GitHub",      pct: 80 },
  { name: "GitLab / CI",       pct: 75 },
];

const TOOLS = ["VS Code","Figma","Webpack","npm","GitHub","GitLab","Sass","Chrome DevTools","REST APIs","Postman","WordPress CLI"];

const PROJECTS = [
  {
    title:  "mita garden club",
    desc:   "Expertly translated complex Figma/Adobe XD designs into responsive, pixel-perfect websites using BEM and Sass for modular, maintainable codebases.",
    tags:   ["HTML","SCSS","BEM","JavaScript"],
    accent: "#C8A96E",
    link:   "https://www.esforta.co.jp/lp/mgc/",
    num:    "01",
  },
  {
    title:  "nec-lavie.jp",
    desc:   "Built frontend components for NEC LAVIE's official PC e-commerce platform, implementing responsive layouts and interactive UI elements using semantic HTML, SCSS/BEM, ensuring seamless experience across all screen sizes.",
    tags:   ["HTML","SCSS","BEM","JavaScript"],
    accent: "#8BA888",
    link: "https://www.nec-lavie.jp/",
    num:    "02",
  },
  {
    title:  "avantia-bizfillsystem",
    desc:   "Translated Figma designs into responsive, pixel-perfect pages for BizFill System — AVANTIA's B2B real estate and construction solutions platform — using semantic HTML, SCSS/BEM and JavaScript.",
    tags:   ["HTML","SCSS","BEM","JavaScript"],
    accent: "#8BA888",
    link: "https://bizfill.avantia-g.co.jp/about/",
    num:    "03",
  },
];

/* ============================================================ ICONS */
const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const MapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const GraduationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);
const CodeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);
const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

/* ============================================================ HOOKS */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.3 });
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return active;
}

/* ============================================================ NAVBAR */
function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

  // Body scroll lock when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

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
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', fontWeight: 500,
            color: 'var(--bg)', letterSpacing: '0.05em', flexShrink: 0,
          }}>{PROFILE.initials}</div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
            {NAV_LINKS.map(l => (
              <button key={l.label}
                className={`nav-link ${active === l.href.replace('#','') ? 'active' : ''}`}
                onClick={() => handleNav(l.href)}>
                {l.label}
              </button>
            ))}
            <button className="btn-gold" style={{ padding: '9px 22px', fontSize: '0.65rem' }}
              onClick={() => handleNav('#contact')}>
              Contact
            </button>
          </div>

          {/* Theme toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: 'var(--muted)' }}>{theme === 'dark' ? <MoonIcon /> : <SunIcon />}</span>
            <div className={`theme-toggle ${theme === 'light' ? 'light' : ''}`} onClick={toggleTheme}>
              <div className="theme-toggle-knob" />
            </div>
          </div>

          {/* Hamburger */}
          <button className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px', zIndex: 999 }}>
            <span className="hamburger-bar bar1" />
            <span className="hamburger-bar bar2" />
            <span className="hamburger-bar bar3" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((l, i) => (
          <button key={l.label}
            onClick={() => handleNav(l.href)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2rem, 10vw, 3.5rem)',
              fontWeight: 300, color: 'var(--text)',
              letterSpacing: '0.05em',
              transition: 'color 0.3s',
              padding: '8px 0',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}>
            {l.label}
          </button>
        ))}
        <div style={{ marginTop: '20px' }}>
          <button className="btn-gold" onClick={() => handleNav('#contact')}>Contact</button>
        </div>
      </div>
    </>
  );
}

/* ============================================================ HERO */
function Hero() {
  // CV download handler — tries real download, falls back to alert with instructions
  const handleCVDownload = () => {
    // Option 1: Direct link download (works if CV is hosted somewhere)
    // Uncomment & set real URL when ready:
    // window.open(PROFILE.cvUrl, '_blank');

    // Option 2: Show info (placeholder until CV is hosted)
    alert("CV download: Please host your CV PDF and update PROFILE.cvUrl in the code with the actual URL, then use:\nwindow.open(PROFILE.cvUrl, '_blank')");

    // Option 3 (if using Vite/CRA with cv in /public folder):
    // const link = document.createElement('a');
    // link.href = '/Raksha-Bhattarai-cv.pdf';
    // link.download = 'Raksha-Bhattarai-cv.pdf';
    // link.click();
  };

  return (
    <section id="home" className="hero-pad" style={{
      minHeight: 'clamp(85vh, 70vh, 100vh)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: 'clamp(100px, 15vh, 160px) clamp(20px, 8vw, 120px) 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none' }} />

      {/* Corner accents — hidden on very small screens */}
      <div className="desktop-only" style={{
        position: 'absolute', top: '120px', right: 'clamp(20px, 8vw, 120px)',
        width: '1px', height: '120px', background: 'linear-gradient(to bottom, var(--gold), transparent)',
      }} />

      <div className="anim-fade-up delay-1" style={{ marginBottom: '8px' }}>
        <span className="font-mono" style={{ fontSize: 'clamp(0.6rem, 2vw, 0.75rem)', color: 'var(--gold)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          Hello, I'm
        </span>
      </div>

      <h1 className="font-display anim-fade-up delay-2" style={{
        fontSize: 'clamp(2.8rem, 10vw, 8rem)',
        fontWeight: 300,
        lineHeight: 0.95,
        letterSpacing: '-0.01em',
        marginBottom: '16px',
        color: 'var(--text)',
      }}>
        {PROFILE.name.split(' ').map((part, i) => (
          <span key={i} style={{ display: 'block' }}>
            {i === 1 ? <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>{part}</em> : part}
          </span>
        ))}
      </h1>

      <div className="anim-fade-up delay-3" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '40px', height: '1px', background: 'var(--gold)', flexShrink: 0 }} />
        <span className="font-mono" style={{ fontSize: 'clamp(0.65rem, 2.5vw, 0.9rem)', color: 'var(--muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {PROFILE.role}
        </span>
      </div>

      <p className="font-body anim-fade-up delay-4" style={{
        fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
        color: 'var(--muted)',
        maxWidth: '500px',
        lineHeight: 1.8,
        marginBottom: '48px',
        fontWeight: 300,
      }}>
        Frontend Developer specializing in React, SCSS/BEM & WordPress.
        Turning complex problems into clean, performant web experiences.
      </p>

      {/* CTAs */}
      <div className="hero-cta-wrap anim-fade-up delay-5" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '64px' }}>
        {/* CV Download button — real <a> tag for proper download */}
        <a
          href="/Raksha-Bhattarai-cv.pdf"
          download="Raksha-Bhattarai-cv.pdf"
          className="btn-gold"
          onClick={(e) => {
            // If using a hosted URL, redirect to it instead
            // Uncomment below if CV is hosted:
            // e.preventDefault();
            // window.open(PROFILE.cvUrl, '_blank');
          }}
        >
          <DownloadIcon />
          Download CV
        </a>
        <button className="btn-outline" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
          Get In Touch
        </button>
      </div>
    </section>
  );
}

/* ============================================================ ABOUT */
function About() {
  useScrollReveal();
  return (
    <section id="about" className="section-pad" style={{ padding: 'clamp(60px, 12vh, 140px) clamp(20px, 8vw, 120px)', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '48px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>About Me</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 7vw, 5rem)', fontWeight: 300, lineHeight: 1, color: 'var(--text)' }}>
            The Developer<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Behind the Code</em>
          </h2>
        </div>

        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px,100%), 1fr))',
          gap: 'clamp(32px, 6vw, 80px)',
          alignItems: 'start',
        }}>
          {/* Identity Card */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: 'clamp(24px, 4vw, 40px)',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '60px', background: 'var(--gold)', opacity: 0.08 }} />
              <div style={{
                width: '70px', height: '70px',
                background: 'linear-gradient(135deg, var(--gold), var(--gold2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.8rem', fontWeight: 300, color: 'var(--bg)',
                marginBottom: '20px', flexShrink: 0,
              }}>{PROFILE.initials}</div>

              <h3 className="font-display" style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '4px' }}>
                {PROFILE.name}
              </h3>
              <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
                {PROFILE.role}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                {["React Dev","JavaScript","WordPress"].map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '14px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer"
                  style={{ color: 'var(--muted)', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--muted)'}>
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>

            {/* Degree */}
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: 'clamp(20px, 3vw, 32px)', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ color: 'var(--gold)' }}><GraduationIcon /></div>
                <span className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase' }}>Education</span>
              </div>
              <div className="degree-card">
                <h4 className="font-display" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '6px', lineHeight: 1.2 }}>
                  {PROFILE.degree.title}
                </h4>
                <p className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '10px' }}>
                  {PROFILE.degree.uni}
                </p>
                <p className="font-body" style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '10px' }}>
                  {PROFILE.degree.highlight}
                </p>
                <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>
                  {PROFILE.degree.year}
                </span>
              </div>
            </div>
          </div>

          {/* Bio text */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingTop: '8px' }}>
            <p className="font-body" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--muted)', lineHeight: 1.9, fontWeight: 300 }}>
              {PROFILE.bio}
            </p>
            <p className="font-body" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--muted)', lineHeight: 1.9, fontWeight: 300 }}>
              My journey spans from semantic HTML &amp; BEM-structured SCSS to reactive React applications and WordPress ecosystems. I believe great frontend work lives at the intersection of engineering precision and visual artistry.
            </p>
            {/* Available badge */}
            {PROFILE.available && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 20px', border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', flexShrink: 0 }} />
                <span className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text)', textTransform: 'uppercase' }}>
                  Available for new opportunities
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ SKILLS */
function Skills() {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-pad" style={{ padding: 'clamp(60px, 12vh, 140px) clamp(20px, 8vw, 120px)', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '48px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>Technical Skills</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 7vw, 5rem)', fontWeight: 300, color: 'var(--text)', lineHeight: 1 }}>
            My <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Toolkit</em>
          </h2>
        </div>

        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px,100%), 1fr))', gap: '60px' }}>
          {/* Skill Bars */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Proficiency Levels
            </h3>
            {SKILLS.map((sk, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span className="font-body" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.85rem)', color: 'var(--text)', fontWeight: 400 }}>{sk.name}</span>
                  <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>{sk.pct}%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className={`skill-bar-fill ${animated ? 'animated' : ''}`}
                    style={{ '--pct': `${sk.pct}%`, transitionDelay: `${i * 0.1}s` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div className="reveal">
              <h3 className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '20px' }}>
                Specialties
              </h3>
              <div className="specialties-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { name: "React SPA",    detail: "Hooks, Context, React Router" },
                  { name: "SCSS / BEM",   detail: "Scalable CSS Architecture"    },
                  { name: "WP Themes",    detail: "Custom CPTs & Templates"      },
                  { name: "Responsive",   detail: "Mobile-first, all breakpoints"},
                  { name: "Git & GitHub", detail: "Version control & PRs"        },
                  { name: "GitLab CI",    detail: "Pipelines & Deployment"       },
                ].map((sp, i) => (
                  <div key={i} style={{
                    background: 'var(--card-bg)', border: '1px solid var(--border)',
                    padding: 'clamp(14px, 2vw, 18px)', transition: 'border-color 0.3s, transform 0.3s',
                    cursor: 'default',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.transform='translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateY(0)'; }}>
                    <div style={{ color: 'var(--gold)', marginBottom: '8px' }}><CodeIcon /></div>
                    <div className="font-body" style={{ fontSize: 'clamp(0.78rem, 2vw, 0.85rem)', fontWeight: 600, color: 'var(--text)', marginBottom: '4px' }}>{sp.name}</div>
                    <div className="font-body" style={{ fontSize: '0.72rem', color: 'var(--muted)', lineHeight: 1.4 }}>{sp.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal">
              <h3 className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '20px' }}>
                Tools & Ecosystem
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {TOOLS.map((t, i) => <span key={i} className="tech-pill" style={{ cursor: 'default' }}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ PROJECTS */
function Projects() {
  return (
    <section id="projects" className="section-pad" style={{ padding: 'clamp(60px, 12vh, 140px) clamp(20px, 8vw, 120px)', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '40px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>Portfolio</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 7vw, 5rem)', fontWeight: 300, color: 'var(--text)', lineHeight: 1 }}>
            Selected<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Projects</em>
          </h2>
        </div>

        <div className="projects-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))',
          gap: '24px',
        }}>
          {PROJECTS.map((proj, i) => (
            <div
              key={i}
              className="project-card"
              style={{ position: 'relative', animationDelay: `${i * 0.08}s` }}
            >
              <div className="card-overlay" />
              <div style={{ height: '3px', background: `linear-gradient(90deg, ${proj.accent}, transparent)` }} />
              <div style={{ padding: 'clamp(20px, 4vw, 36px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <span className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: proj.accent }}>{proj.num}</span>
                </div>
                <h3 className="font-display" style={{
                  fontSize: 'clamp(1.2rem, 3vw, 1.7rem)', fontWeight: 400,
                  color: 'var(--text)', marginBottom: '12px', lineHeight: 1.2,
                }}>{proj.title}</h3>
                <p className="font-body" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.84rem)', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '20px', fontWeight: 300 }}>
                  {proj.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: proj.link ? '20px' : '0' }}>
                  {proj.tags.map(t => <span key={t} className="tech-pill" style={{ fontSize: '0.58rem' }}>{t}</span>)}
                </div>
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--gold)', fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.1em', textDecoration: 'none', transition: 'gap 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                    onMouseLeave={e => e.currentTarget.style.gap = '6px'}>
                    View Project <ExternalIcon />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ CONTACT */
function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1800);
  };

  return (
    <section id="contact" className="section-pad" style={{ padding: 'clamp(60px, 12vh, 140px) clamp(20px, 8vw, 120px)', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '48px' }}>
          <div className="section-label" style={{ marginBottom: '20px' }}>Get In Touch</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 7vw, 5rem)', fontWeight: 300, color: 'var(--text)', lineHeight: 1 }}>
            Let's Build<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Something Great</em>
          </h2>
        </div>

        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px,100%), 1fr))', gap: '60px' }}>
          {/* Left */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <p className="font-body" style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>
              I'm actively looking for exciting frontend roles and freelance projects.
              Whether you need a React app, a WordPress site, or a complete frontend overhaul — let's talk.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: <MailIcon />, label: "Email",    val: PROFILE.email,     href: `mailto:${PROFILE.email}` },
                { icon: <MapIcon />,  label: "Location", val: PROFILE.location,  href: "#" },
              ].map((item, i) => (
                <a key={i} href={item.href} className="social-link" style={{ color: 'var(--text)' }}>
                  <div style={{
                    width: '44px', height: '44px', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--gold)', flexShrink: 0,
                  }}>{item.icon}</div>
                  <div style={{ minWidth: 0 }}>
                    <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{item.label}</div>
                    <div className="font-body" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', color: 'var(--text)', marginTop: '2px', wordBreak: 'break-all' }}>{item.val}</div>
                  </div>
                </a>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
              <div className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '16px' }}>
                Find Me Online
              </div>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="social-link">
                <div style={{ color: 'var(--gold)', width: '20px', flexShrink: 0 }}><LinkedinIcon size={18} /></div>
                <div>
                  <span className="font-body" style={{ fontSize: '0.85rem', color: 'var(--text)', marginRight: '8px' }}>LinkedIn</span>
                  <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Raksha Bhattarai</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="reveal">
            {sent ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', textAlign: 'center', padding: '60px 0' }}>
                <div style={{ width: '60px', height: '60px', border: '1px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', fontSize: '1.5rem', fontFamily: 'DM Mono' }}>OK</div>
                <div className="success-msg">Message sent! I'll get back to you within 24 hours.</div>
                <button className="btn-outline" onClick={() => { setSent(false); setForm({ name:'',email:'',subject:'',message:'' }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="contact-name-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Name</label>
                    <input className="form-input" type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div>
                    <label className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Email</label>
                    <input className="form-input" type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Subject</label>
                  <input className="form-input" type="text" name="subject" placeholder="Project Inquiry / Job Opportunity" value={form.subject} onChange={handleChange} required />
                </div>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Message</label>
                  <textarea className="form-input" name="message" rows={6} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={handleChange} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-gold" style={{ width: '100%', padding: '16px', fontSize: '0.7rem' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ FOOTER */
function Footer({ theme, toggleTheme }) {
  return (
    <footer style={{
      background: 'var(--bg)',
      borderTop: '1px solid var(--border)',
      padding: 'clamp(20px, 2vh, 50px) clamp(20px, 6vw, 120px)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="footer-inner" style={{
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between', gap: '20px',
        }}>
          <div>
            <div className="font-display" style={{ fontSize: 'clamp(1.3rem, 4vw, 2rem)', fontWeight: 300, color: 'var(--text)', marginBottom: '4px' }}>
              {PROFILE.name}
            </div>
            <div className="font-mono footer-name" style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {PROFILE.role}
            </div>
          </div>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" style={{
            width: '40px', height: '40px', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--muted)', transition: 'all 0.3s', textDecoration: 'none',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--muted)'; }}>
            <LinkedinIcon size={18} />
          </a>
        </div>
        <p className="footer-copy" style={{ fontSize: 'clamp(0.65rem , 0.65rem, 0.95rem )', color: 'var(--gold)', textAlign:'center', marginTop: '10px', letterSpacing: '0.2em' }} >© 2026 Raksha Bhattarai. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ============================================================ APP */
export default function App() {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  return (
    <div className="grain" style={{ minHeight: '100vh' }}>
      <GlobalStyles />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}