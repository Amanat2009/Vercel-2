import React, { useEffect, useState } from 'react';

const CursorTrail = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    let lastTime = 0;
    
    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 50) return; // Throttle to every 50ms
      lastTime = now;

      const newParticle = {
        id: now,
        x: e.clientX,
        y: e.clientY,
        icon: Math.random() > 0.5 ? 'Zzz' : '☕'
      };

      setParticles((prev) => [...prev, newParticle]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            fontFamily: 'var(--font-display)',
            fontSize: '16px',
            color: p.icon === 'Zzz' ? 'var(--accent-saffron)' : '#fff',
            animation: 'floatUp 1s ease-out forwards',
            pointerEvents: 'none'
          }}
        >
          {p.icon}
        </div>
      ))}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0.8; }
          100% { transform: translateY(-30px) scale(1.5); opacity: 0; }
        }
      `}} />
    </div>
  );
};

export default CursorTrail;
