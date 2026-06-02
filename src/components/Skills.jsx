import React from "react";
import { SKILL_CATEGORIES } from "./Data";

function Skills() {
  return (
    <section id="skills" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p className="font-mono" style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '40px' }}>02 / Technical Domain</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} style={{ background: 'var(--surface)', padding: '35px', border: '1px solid var(--border)' }}>
              <h3 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '25px', color: 'var(--text)' }}>{cat.title}</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {cat.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '4px', height: '4px', background: 'var(--gold)', borderRadius: '50%' }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;