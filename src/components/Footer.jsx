import React from "react";
import { PROFILE, NAV_LINKS } from "./Data";
import { GithubIcon, GitlabIcon } from "./Icons";

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleFooterNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '80px 0 40px 0',
      marginTop: '120px',
      background: 'linear-gradient(to top, var(--bg2), transparent)',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        marginBottom: '60px'
      }}>
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--text)' }}>
            {PROFILE.nameShort}<span style={{ color: 'var(--gold)' }}>.</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', maxWidth: '280px', lineHeight: '1.6' }}>
            {PROFILE.role} specializing in clean architectural structures and pixel-perfect interactive design.
          </p>
          {PROFILE.available && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
              <span style={{
                width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%',
                boxShadow: '0 0 12px #4ade80', display: 'inline-block'
              }} />
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text)', letterSpacing: '0.05em' }}>
                AVAILABLE FOR FREELANCE
              </span>
            </div>
          )}
        </div>

        {/* Navigation Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h4 className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.1em', uppercase: 'true' }}>
            // EXPLORE
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
            {NAV_LINKS.map(l => (
              <button 
                key={l.label} 
                className="nav-link"
                onClick={() => handleFooterNav(l.href)}
                style={{ background: 'none', border: 'none', cursor: 'none', padding: '2px 0' }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Social Ecosystem Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h4 className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>
            // CONNECT
          </h4>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" 
               style={{ color: 'var(--muted)', padding: '10px', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}
               onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}>
              <GithubIcon size={20} />
            </a>
            <a href={PROFILE.socials.gitlab} target="_blank" rel="noreferrer" 
               style={{ color: 'var(--muted)', padding: '10px', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}
               onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}>
              <GitlabIcon size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '30px',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.05em' }}>
          &copy; {currentYear} {PROFILE.nameShort}. All Rights Reserved.
        </div>
        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
          Environment: <span style={{ color: 'var(--gold)' }}>Production_Ready</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;