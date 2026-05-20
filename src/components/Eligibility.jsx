import React from 'react';
import { Check } from 'lucide-react';

const Eligibility = () => {
  const criteria = [
    { num: '01', title: 'Currently unmotivated', sub: 'Burnout is a valid state of being.' },
    { num: '02', title: 'Averse to corporate jargon', sub: 'If you say "circle back", you are disqualified.' },
    { num: '03', title: 'Believes in the right to nap', sub: 'Siestas should be globally mandated.' }
  ];

  return (
    <section id="eligibility" style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 64px' }}>
          <h2 className="display-text" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>ARE YOU <span style={{ color: 'var(--accent-saffron)' }}>ELIGIBLE?</span></h2>
          <p className="lead-text" style={{ margin: '24px auto 0' }}>
            We have very strict requirements for joining the Ren Janta Party. See if you make the cut.
          </p>
        </div>

        <ul style={{ listStyle: 'none', maxWidth: '920px', margin: '0 auto', display: 'grid', gap: '16px' }}>
          {criteria.map((c) => (
            <li key={c.num} style={{
              display: 'grid',
              gridTemplateColumns: '100px 1fr 64px',
              gridTemplateAreas: '"num title tick" "num sub tick"',
              alignItems: 'center',
              gap: '4px 28px',
              padding: '32px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              boxShadow: '4px 4px 0 rgba(255,255,255,0.05)',
              transition: 'all 0.3s ease',
              cursor: 'default'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translate(-4px, -4px)';
              e.currentTarget.style.boxShadow = '8px 8px 0 rgba(255, 107, 26, 0.2)';
              e.currentTarget.style.borderColor = 'var(--accent-saffron)';
              const tick = e.currentTarget.querySelector('.ck-tick');
              if (tick) {
                tick.style.background = 'var(--accent-green)';
                tick.style.color = '#fff';
                tick.style.borderColor = 'var(--accent-green)';
              }
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = '4px 4px 0 rgba(255,255,255,0.05)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              const tick = e.currentTarget.querySelector('.ck-tick');
              if (tick) {
                tick.style.background = 'transparent';
                tick.style.color = 'var(--accent-green)';
                tick.style.borderColor = 'var(--border-strong)';
              }
            }}>
              <div style={{ gridArea: 'num', fontFamily: 'var(--font-mono)', fontSize: '14px', letterSpacing: '0.22em', color: 'var(--accent-saffron-deep)', fontWeight: 600 }}>
                {c.num}
              </div>
              <div style={{ gridArea: 'title', fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--text-primary)', letterSpacing: '-0.005em', lineHeight: 1 }}>
                {c.title}
              </div>
              <div style={{ gridArea: 'sub', fontFamily: 'var(--font-sans)', fontSize: '15px', fontStyle: 'italic', color: 'var(--text-secondary)', marginTop: '6px' }}>
                {c.sub}
              </div>
              <div className="ck-tick" style={{
                gridArea: 'tick',
                width: '48px', height: '48px',
                border: '1px solid var(--border-strong)',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--accent-green)',
                background: 'transparent',
                transition: 'all 0.3s ease'
              }}>
                <Check size={24} />
              </div>
            </li>
          ))}
        </ul>
        
        <div style={{ marginTop: '56px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
            * If you checked all 3 boxes, congratulations. You're one of us.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Eligibility;
