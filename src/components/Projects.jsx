import React from 'react';
import { PROJECTS } from './Data';

function Projects() {
  return (
    <section id="projects" style={{ padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p className="font-mono" style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '40px' }}>03 / Selected Production</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
          {PROJECTS.map((proj, idx) => (
            <div key={idx} style={{
              background: 'var(--bg2)', border: '1px solid var(--border)', padding: '45px',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              position: 'relative', transition: 'transform 0.3s'
            }}>
              <div>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>{proj.category}</span>
                <h3 className="font-display" style={{ fontSize: '2rem', margin: '10px 0 20px 0' }}>{proj.title}</h3>
                <p style={{ color: 'var(--muted)', maxWidth: '750px', marginBottom: '25px' }}>{proj.desc}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {proj.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="font-mono" style={{ fontSize: '0.65rem', background: 'var(--bg3)', border: '1px solid var(--border)', padding: '5px 12px', color: 'var(--text)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;