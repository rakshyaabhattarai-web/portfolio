import React from "react";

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
      --nav-bg:    rgba(8,8,8,0.85);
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
      --nav-bg:    rgba(245,242,236,0.9);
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
      cursor: none;
    }

    ::selection { background: var(--gold); color: var(--bg); }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

    .cursor-dot {
      width: 8px; height: 8px;
      background: var(--gold);
      border-radius: 50%;
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: transform 0.1s ease;
    }
    .cursor-ring {
      width: 36px; height: 36px;
      border: 1.5px solid var(--gold);
      border-radius: 50%;
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      transition: transform 0.12s ease, width 0.25s ease, height 0.25s ease, opacity 0.25s ease;
      opacity: 0.5;
    }
    .cursor-ring.hovered { width: 60px; height: 60px; opacity: 0.9; }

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
    @keyframes marquee  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes float    { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
    @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    .anim-fade-up      { opacity:0; animation: fadeUp 0.7s ease forwards; }
    .anim-fade-in      { opacity:0; animation: fadeIn 0.6s ease forwards; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.25s; }
    .delay-3 { animation-delay: 0.4s; }

    .marquee-track { display:flex; width:max-content; animation: marquee 28s linear infinite; }

    .nav-link {
      font-family: 'DM Mono', monospace;
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      position: relative;
      transition: color 0.3s;
      cursor: none;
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

    .btn-gold {
      background: var(--gold);
      color: var(--bg);
      font-family: 'DM Mono', monospace;
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 14px 32px;
      border: none;
      cursor: none;
      transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
      font-weight: 500;
      display: inline-block;
      text-decoration: none;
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
      cursor: none;
      transition: border-color 0.3s, color 0.3s, transform 0.2s;
      display: inline-block;
      text-decoration: none;
    }
    .btn-outline:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }

    .theme-toggle {
      width: 44px; height: 24px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 12px;
      position: relative;
      cursor: none;
      transition: background 0.3s, border-color 0.3s;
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

    .mobile-menu {
      position: fixed;
      inset: 0;
      background: var(--bg);
      z-index: 998;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 40px;
      transform: translateX(100%);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
    }
    .mobile-menu.open { transform: translateX(0); }

    .hamburger-bar {
      display: block;
      width: 22px; height: 1.5px;
      background: var(--text);
      transition: all 0.3s ease;
    }
    
    @media (max-width: 768px) {
      body { cursor: auto; }
      .cursor-dot, .cursor-ring { display: none; }
    }
  `}</style>
);

export default GlobalStyles;