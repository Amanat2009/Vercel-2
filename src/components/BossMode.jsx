import React, { useState } from 'react';

const BossMode = () => {
  const [isBossMode, setIsBossMode] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsBossMode(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 9990,
          background: '#e74c3c',
          color: '#fff',
          border: 'none',
          padding: '12px 16px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 'bold',
          fontSize: '12px',
          borderRadius: '4px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      >
        ⚠️ BOSS IS COMING
      </button>

      {isBossMode && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: '#fff',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div style={{ background: '#217346', color: '#fff', padding: '10px 16px', fontFamily: 'Segoe UI, sans-serif', fontSize: '14px', display: 'flex', justifyContent: 'space-between' }}>
            <span>📊 Q3_Financial_Projections_Final_V4.xlsx - Excel</span>
            <button 
              onClick={() => setIsBossMode(false)}
              style={{ color: '#fff', background: 'transparent', border: 'none', fontSize: '16px', cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '50px repeat(10, 1fr)', gridAutoRows: '30px', flex: 1, borderTop: '1px solid #ccc' }}>
            {/* Fake spreadsheet grid */}
            {Array.from({ length: 200 }).map((_, i) => (
              <div key={i} style={{ 
                borderRight: '1px solid #e0e0e0', 
                borderBottom: '1px solid #e0e0e0', 
                background: i % 11 === 0 ? '#f3f2f1' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#666',
                fontFamily: 'Segoe UI, sans-serif',
                fontSize: '12px'
              }}>
                {i % 11 === 0 ? Math.floor(i/11) + 1 : (Math.random() > 0.7 ? `$${(Math.random() * 1000).toFixed(2)}` : '')}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default BossMode;
