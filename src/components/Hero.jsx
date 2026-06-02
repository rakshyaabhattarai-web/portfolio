import React, { useState, useEffect } from "react";
import { PROFILE } from "./Data";

function Hero() {
  const [word, setWord] = useState(0);
  const words = ["Interfaces", "Experiences", "Solutions", "Products"];

  useEffect(() => {
    const id = setInterval(() => setWord(w => (w + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '100px 20px' }}>
      <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: 'var(--text)' }}>
        {PROFILE.tagline} <br />
        <span style={{ color: 'var(--gold)' }}>{words[word]}</span>
      </h1>
      <p style={{ color: 'var(--muted)', marginTop: '20px', maxWidth: '600px' }}>{PROFILE.bio}</p>
    </section>
  );
}

export default Hero;