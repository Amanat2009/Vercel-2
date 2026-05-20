import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';

function AbstractShapes() {
  const group = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t / 4) / 2;
    group.current.rotation.x = Math.cos(t / 4) / 2;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-2, 1, -2]}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#ff6b1a" roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[2, -1, 1]}>
          <torusGeometry args={[1, 0.4, 16, 32]} />
          <meshStandardMaterial color="#2ecc71" roughness={0.2} metalness={0.5} wireframe />
        </mesh>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh position={[0, 2, -1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#f4ebd7" roughness={0.1} metalness={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

const Hero3D = () => {
  return (
    <section style={{ 
      height: '100vh', 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr',
      alignItems: 'center',
      borderBottom: '1px solid var(--border-subtle)',
      position: 'relative',
      overflow: 'hidden'
    }} className="container">
      
      <div style={{ zIndex: 10, paddingRight: '40px' }}>
        <div className="eyebrow">
          <span style={{ 
            display: 'inline-block', 
            width: '8px', 
            height: '8px', 
            background: 'var(--blood)', 
            borderRadius: '50%', 
            marginRight: '12px',
            animation: 'pulse 1.5s infinite'
          }}></span>
          Party Launch · Live since yesterday
        </div>
        
        <h1 className="display-text" style={{ marginBottom: '24px' }}>
          Voice of the<br />
          <span style={{ color: 'var(--accent-saffron)' }}>Lazy</span> &amp;<br />
          <em>Unemployed.</em>
        </h1>
        
        <p className="lead-text" style={{ marginBottom: '40px' }}>
          A political party for the people the system forgot to count.
          Five demands. Zero sponsors. One large, stubborn movement.
        </p>
        
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <a href="#join" className="btn-primary">
            Join the Party
            <span className="arr">→</span>
          </a>
          <a href="#manifesto" style={{
            fontFamily: 'var(--font-condensed)',
            fontSize: '14px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
            borderBottom: '1px solid var(--text-secondary)',
            paddingBottom: '6px',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.target.style.color = 'var(--accent-saffron)';
            e.target.style.borderColor = 'var(--accent-saffron)';
          }}
          onMouseOut={(e) => {
            e.target.style.color = 'var(--text-secondary)';
            e.target.style.borderColor = 'var(--text-secondary)';
          }}>
            Read the Manifesto
          </a>
        </div>
        
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pulse {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}} />
      </div>

      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55vw' }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <AbstractShapes />
          <Environment preset="city" />
          <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        </Canvas>
      </div>
      
    </section>
  );
};

export default Hero3D;
