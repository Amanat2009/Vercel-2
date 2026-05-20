import React, { useState } from 'react';

const RedButton = () => {
  const [sleeping, setSleeping] = useState(false);

  const handleClick = () => {
    setSleeping(true);
    setTimeout(() => {
      setSleeping(false);
    }, 5000);
  };

  return (
    <>
      <div style={{ textAlign: 'center', padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 className="display-text" style={{ fontSize: '32px', marginBottom: '24px' }}>DO NOT CLICK</h3>
        <button
          onClick={handleClick}
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #ff4b4b, #b90000)',
            border: '8px solid #5a0000',
            boxShadow: '0 10px 20px rgba(0,0,0,0.5), inset 0 -5px 15px rgba(0,0,0,0.3)',
            cursor: 'pointer',
            transition: 'transform 0.1s',
            outline: 'none'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95) translateY(5px)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1) translateY(0)'}
        />
      </div>

      {sleeping && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.9)',
          zIndex: 9995,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '120px',
            color: 'var(--accent-saffron)',
            animation: 'snore 2s infinite'
          }}>
            Zzz...
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', color: '#fff', fontSize: '20px', marginTop: '24px' }}>
            The website is taking a mandatory nap. Please try again later.
          </p>
          <style dangerouslySetInnerHTML={{__html:`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes snore {
              0% { transform: scale(1); opacity: 0.5; }
              50% { transform: scale(1.2); opacity: 1; }
              100% { transform: scale(1); opacity: 0.5; }
            }
          `}} />
        </div>
      )}
    </>
  );
};

export default RedButton;
