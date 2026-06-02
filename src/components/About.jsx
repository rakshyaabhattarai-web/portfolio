import React, { useState, useEffect } from "react";

function Hero() {
  const [word, setWord] = useState(0);
  const [count, setCount] = useState({ proj: 0, exp: 0, tech: 0 });
  const words = ["Interfaces", "Experiences", "Solutions", "Products"];

  useEffect(() => {
    const id = setInterval(() => setWord(w => (w + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const targets = { proj: 20, exp: 3, tech: 8 };
    let frame;
    const tick = () => {
      setCount(c => {
        const next = {
          proj: Math.min(c.proj + 1, targets.proj),
          exp:  Math.min(c.exp   + 0.1, targets.exp),
          tech: Math.min(c.tech + 0.5, targets.tech),
        };
        if (next.proj < targets.proj || next.exp < targets.exp || next.tech < targets.tech) {
          frame = requestAnimationFrame(tick);
        }
        return next;
      });
    };
    setTimeout(() => { frame = requestAnimationFrame(tick); }, 800);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      padding: 'clamp(100px, 15vh, 160px) clamp(20px, 8vw, 120px) 80px',
      position: 'relative', 
      overflow: 'hidden',
    }}>
      <div className="anim-fade-up delay-1" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '8px', height: '8px', background: 'var(--gold)', borderRadius: '50%' }} />
          <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Available for Freelance & Remote Work
          </span>
        </div>

        <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', lineHeight: '1.1', fontWeight: 300, maxWidth: '900px' }}>
          Crafting High-Performance <br />
          <span style={{ color: 'var(--gold)', position: 'relative', display: 'inline-block', transition: 'all 0.5s' }}>
            {words[word]}
          </span>
        </h1>

        <p style={{ color: 'var(--muted)', fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', maxWidth: '540px', lineHeight: '1.7', marginTop: '10px' }}>
          Hi, I'm a passionate frontend developer specializing in building pixel-perfect, interactive, and modern web applications with clean architecture.
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '30px', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn-gold" style={{ cursor: 'none' }}>View My Work</a>
          <a href="#contact" className="btn-outline" style={{ cursor: 'none' }}>Get In Touch</a>
        </div>
      </div>

      {/* Counter Statistics Container */}
      <div className="anim-fade-up delay-4" style={{ 
        display: 'flex', 
        gap: 'clamp(40px, 6vw, 100px)', 
        marginTop: '100px', 
        borderTop: '1px solid var(--border)', 
        paddingTop: '40px',
        flexWrap: 'wrap'
      }}>
        <div>
          <div className="stat-num">{Math.floor(count.exp)}+</div>
          <div className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em', marginTop: '4px' }}>YEARS EXPERIENCE</div>
        </div>
        <div>
          <div className="stat-num">{count.proj}+</div>
          <div className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em', marginTop: '4px' }}>PROJECTS COMPLETED</div>
        </div>
        <div>
          <div className="stat-num">{Math.floor(count.tech)}</div>
          <div className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em', marginTop: '4px' }}>CORE TECHNOLOGIES</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;