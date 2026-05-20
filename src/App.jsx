import React from 'react'
import Navbar from './components/Navbar'
import Hero3D from './components/Hero3D'
import Manifesto from './components/Manifesto'
import Eligibility from './components/Eligibility'
import Founder from './components/Founder'
import Contact from './components/Contact'
import CursorTrail from './components/CursorTrail'
import BossMode from './components/BossMode'
import RedButton from './components/RedButton'
import ExcuseGenerator from './components/ExcuseGenerator'

function App() {
  return (
    <>
      <CursorTrail />
      <BossMode />
      
      {/* Top Ticker */}
      <div style={{
        background: '#fff',
        color: '#000',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        padding: '9px 0',
        overflow: 'hidden',
        borderBottom: '2px solid var(--accent-saffron)',
        whiteSpace: 'nowrap',
        display: 'flex'
      }}>
        <div style={{
          display: 'flex',
          gap: '56px',
          animation: 'ticker 30s linear infinite'
        }}>
          <span>✦ Party Launch · Volume 1, Edition 1</span>
          <span>✦ Filed under: General Disgruntlement</span>
          <span>✦ Sponsored by no one. Funded by nothing.</span>
          <span>✦ HQ: Wherever the wifi works</span>
          <span>✦ Now accepting rants, retweets, and resentment</span>
          
          {/* Duplicate for seamless looping */}
          <span>✦ Party Launch · Volume 1, Edition 1</span>
          <span>✦ Filed under: General Disgruntlement</span>
          <span>✦ Sponsored by no one. Funded by nothing.</span>
          <span>✦ HQ: Wherever the wifi works</span>
          <span>✦ Now accepting rants, retweets, and resentment</span>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}} />
      </div>

      <Navbar />
      
      <main>
        <Hero3D />
        <Manifesto />
        <div className="container">
          <ExcuseGenerator />
        </div>
        <Eligibility />
        <Founder />
        <Contact />
        <RedButton />
      </main>

      <footer style={{
        background: '#050505',
        borderTop: '1px solid var(--border-subtle)',
        padding: '60px 0 24px',
        color: 'var(--text-secondary)'
      }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: '#fff', marginBottom: '8px' }}>
                REN JANTA PARTY
              </div>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', maxWidth: '300px' }}>
                The only political party that promises absolutely nothing, and delivers it on time.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '80px', justifyContent: 'flex-end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-saffron)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Links</div>
                <a href="#vision" style={{ fontSize: '14px' }}>Vision</a>
                <a href="#manifesto" style={{ fontSize: '14px' }}>Manifesto</a>
                <a href="#join" style={{ fontSize: '14px' }}>Join</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-green)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Socials</div>
                <a href="#" style={{ fontSize: '14px' }}>Twitter (X)</a>
                <a href="#" style={{ fontSize: '14px' }}>Instagram</a>
                <a href="#" style={{ fontSize: '14px' }}>Discord</a>
              </div>
            </div>
          </div>
          
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            borderTop: '1px solid var(--border-subtle)', paddingTop: '24px',
            fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em'
          }}>
            <div>© 2026 REN JANTA PARTY</div>
            <div style={{ background: 'var(--accent-saffron)', color: '#fff', padding: '4px 8px', borderRadius: '2px' }}>SATIRE (OR IS IT?)</div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
