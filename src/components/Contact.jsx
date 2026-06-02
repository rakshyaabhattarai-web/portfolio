import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    // Future API submission logic target here
    setTimeout(() => {
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" style={{ padding: '100px 20px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '20px', color: 'var(--gold)' }}>
          Get In Touch
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '30px' }}>
          Have a project in mind or just want to chat? Feel free to drop a message!
        </p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Name</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{
                background: 'var(--input-bg)', border: '1px solid var(--border)',
                padding: '12px', color: 'var(--text)', outline: 'none'
              }} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Email</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={{
                background: 'var(--input-bg)', border: '1px solid var(--border)',
                padding: '12px', color: 'var(--text)', outline: 'none'
              }} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Message</label>
            <textarea 
              rows="5" 
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              style={{
                background: 'var(--input-bg)', border: '1px solid var(--border)',
                padding: '12px', color: 'var(--text)', outline: 'none', resize: 'vertical'
              }}
            />
          </div>

          <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
            Submit Message
          </button>
        </form>

        {status && (
          <p className="font-mono" style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--gold)' }}>
            {status}
          </p>
        )}
      </div>
    </section>
  );
}

export default Contact;