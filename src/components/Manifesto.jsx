import React from 'react';

const Manifesto = () => {
  const demands = [
    { num: '01', text: 'A mandatory 4-day work week, because 5 is a human rights violation.' },
    { num: '02', text: 'Universal Basic Income, or at least Universal Basic Streaming Subscriptions.' },
    { num: '03', text: 'Ban early morning meetings. Nothing good happens before 11 AM.' },
    { num: '04', text: 'Free, high-speed Wi-Fi everywhere. Access to memes is a fundamental right.' },
    { num: '05', text: 'The right to disconnect. When we clock out, we ghost the corporate world.' }
  ];

  return (
    <section id="manifesto" style={{
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-subtle)',
      position: 'relative'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
            THE <span style={{ color: 'var(--accent-green)' }}>MANIFESTO</span>
          </h2>
          <p className="lead-text" style={{ margin: '24px auto 0' }}>
            We aren't asking nicely. We are just stating facts. Here are our core demands for a better, lazier future.
          </p>
        </div>

        <ul style={{ listStyle: 'none', maxWidth: '980px', margin: '0 auto', borderTop: '1px solid var(--border-subtle)' }}>
          {demands.map((d) => (
            <li key={d.num} style={{
              display: 'grid',
              gridTemplateColumns: '120px 1fr',
              gap: '40px',
              padding: '40px 0',
              borderBottom: '1px solid var(--border-subtle)',
              alignItems: 'start',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.paddingLeft = '24px';
              e.currentTarget.style.paddingRight = '24px';
              e.currentTarget.style.background = 'rgba(255, 107, 26, 0.03)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.paddingLeft = '0px';
              e.currentTarget.style.paddingRight = '0px';
              e.currentTarget.style.background = 'transparent';
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '80px',
                lineHeight: 0.85,
                color: 'var(--accent-saffron-deep)',
                letterSpacing: '-0.02em'
              }}>
                {d.num}
              </span>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '22px',
                lineHeight: 1.5,
                color: 'var(--text-primary)',
                fontWeight: 400,
                paddingTop: '16px'
              }}>
                {d.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Manifesto;
