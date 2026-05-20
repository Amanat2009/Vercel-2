import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sent');
    setTimeout(() => setFormState('idle'), 3000);
  };

  return (
    <section id="contact" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'start'
        }}>
          
          <div>
            <h2 className="display-text" style={{ marginBottom: '16px', fontSize: 'clamp(32px, 5vw, 56px)' }}>GET IN <span style={{ color: 'var(--accent-saffron)' }}>TOUCH</span></h2>
            <p className="lead-text">
              Have a grievance? Want to donate your life savings? Just want to say hi? Use the form. We probably won't read it, but it's the thought that counts.
            </p>
            
            <ul style={{ listStyle: 'none', marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <li style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', display: 'grid', gridTemplateColumns: '120px 1fr', gap: '24px', alignItems: 'baseline' }}>
                <span className="eyebrow" style={{ margin: 0 }}>HQ</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '16px', color: 'var(--text-primary)' }}>Wherever the Wi-Fi is free</span>
              </li>
              <li style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', display: 'grid', gridTemplateColumns: '120px 1fr', gap: '24px', alignItems: 'baseline' }}>
                <span className="eyebrow" style={{ margin: 0 }}>EMAIL</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '16px', color: 'var(--text-primary)' }}>dont-reply@renjantaparty.org</span>
              </li>
            </ul>
          </div>
          
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            borderRadius: '8px',
            boxShadow: '8px 8px 0 rgba(255,255,255,0.02)'
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Name</span>
                  <input type="text" required style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-strong)',
                    padding: '12px 16px',
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--text-primary)',
                    borderRadius: '4px',
                    outline: 'none'
                  }} 
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-saffron)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-strong)'}
                  />
                </label>
                
                <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Email</span>
                  <input type="email" required style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-strong)',
                    padding: '12px 16px',
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--text-primary)',
                    borderRadius: '4px',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-saffron)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-strong)'}
                  />
                </label>
              </div>
              
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Your Grievance</span>
                <textarea rows={4} required style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-strong)',
                  padding: '12px 16px',
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--text-primary)',
                  borderRadius: '4px',
                  outline: 'none',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-saffron)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-strong)'}
                />
              </label>
              
              <button type="submit" style={{
                background: formState === 'sent' ? 'var(--accent-green)' : 'var(--accent-saffron)',
                color: '#fff',
                fontFamily: 'var(--font-condensed)',
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '16px 24px',
                border: 'none',
                borderRadius: '4px',
                marginTop: '8px',
                transition: 'background 0.3s'
              }}>
                {formState === 'sent' ? 'Message Sent (Ignored)' : 'Submit Rant'}
              </button>
              
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
