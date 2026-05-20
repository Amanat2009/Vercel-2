import React from 'react';

const Founder = () => {
  return (
    <section id="founder" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.85fr 1fr',
          gap: '80px',
          alignItems: 'center'
        }}>
          
          <div style={{ position: 'relative' }}>
            <div style={{
              border: '1px solid var(--border-subtle)',
              boxShadow: '12px 12px 0 var(--accent-green)',
              background: 'var(--bg-primary)',
              aspectRatio: '4 / 5',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '22px',
              position: 'relative'
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '140px', lineHeight: 0.85, letterSpacing: '-0.04em', color: 'var(--text-secondary)', opacity: 0.2 }}>
                REN
              </span>
              <div style={{
                position: 'absolute',
                bottom: '18px', left: '18px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                background: '#fff',
                color: '#000',
                padding: '7px 14px',
                fontWeight: 600
              }}>
                Official Portrait
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="display-text" style={{ marginBottom: '10px', fontSize: 'clamp(32px, 5vw, 56px)' }}>THE FOUNDER</h2>
            <div style={{
              fontFamily: 'var(--font-condensed)',
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-saffron)',
              marginBottom: '28px',
              paddingBottom: '20px',
              borderBottom: '1px solid var(--border-subtle)'
            }}>
              Ren · Chief Idleness Officer
            </div>
            
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '28px' }}>
              Ren started the party after a particularly grueling 9 AM meeting that could have been an email. Vowing never to wear formal pants again, Ren set out to build a movement for the rest of us.
            </p>
            
            <blockquote style={{
              position: 'relative',
              fontFamily: '"Georgia", serif',
              fontStyle: 'italic',
              fontSize: '22px',
              lineHeight: 1.45,
              color: 'var(--text-primary)',
              paddingLeft: '32px',
              borderLeft: '4px solid var(--accent-saffron-deep)',
              marginBottom: '32px'
            }}>
              <span style={{
                position: 'absolute',
                top: '-28px', left: '18px',
                fontFamily: 'var(--font-display)',
                fontStyle: 'normal',
                fontSize: '90px',
                color: 'var(--accent-saffron-deep)',
                lineHeight: 0.6,
                opacity: 0.3
              }}>"</span>
              I don't have a plan. I don't have sponsors. But I do have a really comfortable couch, and that's a start.
            </blockquote>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Founder;
