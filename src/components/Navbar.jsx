import React from 'react';

const Navbar = () => {
  return (
    <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{
        padding: '16px var(--gutter)',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'center',
        gap: '40px'
      }}>
        
        {/* Brand */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '48px', height: '48px',
            border: '2px solid var(--accent-saffron)',
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--accent-saffron)',
            fontFamily: 'var(--font-display)',
            fontSize: '24px'
          }}>
            R
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', lineHeight: 1 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', letterSpacing: '0.01em', color: 'var(--text-primary)' }}>
              REN JANTA<br />PARTY
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              रेन जनता पार्टी · Est. 2026
            </span>
          </div>
        </a>

        {/* Links */}
        <nav style={{ justifySelf: 'center' }} className="nav-links">
          <ul style={{ listStyle: 'none', display: 'flex', gap: '36px' }}>
            {['Vision', 'Manifesto', 'Eligibility', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} style={{
                  fontFamily: 'var(--font-condensed)',
                  fontSize: '14px',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                  transition: 'color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.color = 'var(--accent-saffron)'}
                onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <a href="#join" style={{
          background: 'transparent',
          color: 'var(--accent-saffron)',
          fontFamily: 'var(--font-condensed)',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '12px 22px',
          border: '2px solid var(--accent-saffron)',
          borderRadius: '4px',
          transition: 'all 0.2s',
        }}
        onMouseOver={(e) => {
          e.target.style.background = 'var(--accent-saffron)';
          e.target.style.color = '#fff';
        }}
        onMouseOut={(e) => {
          e.target.style.background = 'transparent';
          e.target.style.color = 'var(--accent-saffron)';
        }}>
          Join the Party
        </a>
      </div>
    </header>
  );
};

export default Navbar;
