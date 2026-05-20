import React, { useState } from 'react';

const excuses = [
  "I cannot attend the 9 AM sync; I am synergizing my offline bandwidth with my pillow.",
  "I'm currently at capacity prioritizing my horizontal alignment.",
  "My internet is down, and by internet I mean my will to participate.",
  "I'm circle-backing to my bed for a deep-dive into REM sleep.",
  "I need to take this offline. Literally. I'm turning off the router.",
  "I'm currently bandwidth-constrained by an acute case of not wanting to do this."
];

const ExcuseGenerator = () => {
  const [excuse, setExcuse] = useState("Click to generate a foolproof excuse.");

  const generateExcuse = () => {
    const randomIndex = Math.floor(Math.random() * excuses.length);
    setExcuse(excuses[randomIndex]);
  };

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: '8px',
      padding: '24px',
      marginTop: '40px',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.5)'
    }}>
      <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--accent-green)', marginBottom: '16px', textTransform: 'uppercase' }}>
        Corporate Excuse Generator v1.0
      </h3>
      <div style={{ 
        fontFamily: 'var(--font-sans)', 
        fontSize: '18px', 
        fontStyle: 'italic', 
        color: 'var(--text-primary)',
        minHeight: '60px',
        marginBottom: '24px'
      }}>
        "{excuse}"
      </div>
      <button 
        onClick={generateExcuse}
        style={{
          background: 'var(--accent-saffron)',
          color: '#fff',
          border: 'none',
          padding: '10px 16px',
          fontFamily: 'var(--font-condensed)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Generate Excuse
      </button>
    </div>
  );
};

export default ExcuseGenerator;
