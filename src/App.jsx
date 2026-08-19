import React, { useState, useEffect, useRef } from 'react';
import Scene from './components/Scene';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Zap, HardDrive, Lock, LockOpen, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Simulate loading to ensure 3D scene compiles before showing
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="loader">
          <div
            
            
            
          >
            Loading Aether...
          </div>
        </div>
      )}

      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-container">
          <a href="#" className="logo">Aether.</a>
          <div>
            <a href="#preorder" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
              Pre-order
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          {/* 3D Canvas Background */}
          <Scene />
          
          <div className="container">
            <div 
              className="hero-content"
              
              
              
            >
              <h1 className="hero-title">
                The cloud is <br />
                <span className="text-gradient">in your hands.</span>
              </h1>
              <p className="hero-subtitle">
                Aether is a premium, beautifully designed personal server. Take your data back from big tech without sacrificing convenience or aesthetics.
              </p>
              <a href="#preorder" className="btn-primary">
                Pre-order Aether
              </a>
              <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                * Click 5 times to shatter, and 5 more to reform.
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2 
                className="section-title"
                
                
                
              >
                Engineered for <span className="text-gradient">privacy.</span>
              </h2>
              <p 
                className="section-desc"
                
                
                
                
              >
                No military-grade buzzwords. Just standard AES-256 encryption. It's exactly as secure as it needs to be, and it looks incredible on your desk.
              </p>
            </div>

            <div className="features-grid">
              <FeatureCard 
                icon={<Shield className="feature-icon" />}
                title="End-to-End Encrypted"
                desc="Your keys, your data. We mathematically cannot see your files, even if we wanted to."
                delay={0}
                index={0}
                totalCards={3}
              />
              <FeatureCard 
                icon={<Zap className="feature-icon" />}
                title="Real-time Sync"
                desc="Changes reflect across all your devices instantly. Works perfectly on Mac, Windows, and Linux."
                delay={0.1}
                index={1}
                totalCards={3}
              />
              <FeatureCard 
                icon={<HardDrive className="feature-icon" />}
                title="10TB Storage Base"
                desc="Expandable up to 100TB with NVMe SSDs. Never pay a monthly subscription for storage again."
                delay={0.2}
                index={2}
                totalCards={3}
              />
            </div>
          </div>
        </section>

        {/* Honest Showcase Section */}
        <section className="showcase-section">
          <div className="container">
            <div className="showcase-content">
              <div className="showcase-image-wrapper">
                <SecurityAnimation />
              </div>
              
              <div
                
                
                
              >
                <h2 className="section-title">We don't sell data.</h2>
                <p className="feature-text" style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                  Aether isn't backed by ad revenue. Our business model is selling you a beautiful, functional piece of hardware that lasts a decade. 
                </p>
                <p className="feature-text" style={{ marginBottom: '2.5rem', fontSize: '1.125rem' }}>
                  No hidden fees. No forced telemetry. Just a pure, uncompromised storage experience.
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {[
                    "Zero monthly subscriptions",
                    "Open-source sync client",
                    "Self-repairing RAID architecture"
                  ].map((item, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-primary)', marginRight: '1rem' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Specs Section */}
        <section className="specs-section">
          <div className="container">
            <div className="section-header" style={{ marginBottom: '40px' }}>
              <h2 
                className="section-title"
                
                
                
              >
                Designed to outlast your laptop.
              </h2>
              <p 
                className="section-desc"
                
                
                
                
              >
                Built with server-grade components inside a machined aluminum chassis. It's silent, cool, and incredibly fast.
              </p>
            </div>

            <div 
              className="specs-grid"
              
              
              
              
            >
              <div className="spec-item">
                <div className="spec-value">M2</div>
                <div className="spec-label">Apple Silicon</div>
              </div>
              <div className="spec-item">
                <div className="spec-value">32GB</div>
                <div className="spec-label">Unified Memory</div>
              </div>
              <div className="spec-item">
                <div className="spec-value">10GbE</div>
                <div className="spec-label">Ethernet Port</div>
              </div>
              <div className="spec-item">
                <div className="spec-value">4x</div>
                <div className="spec-label">NVMe M.2 Slots</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Aether Inc. All rights reserved.</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.5 }}>Currently in beta. Shipping late 2026.</p>
        </div>
      </footer>
    </>
  );
}

function FeatureCard({ icon, title, desc, delay, index, totalCards }) {
  const cardRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const container = containerRef.current;
    if (!card || !container) return;

    const validIndex = typeof index === 'number' ? index : 0;
    const validTotal = typeof totalCards === 'number' ? totalCards : 1;
    const targetScale = 1 - (validTotal - validIndex) * 0.05;

    gsap.set(card, {
        scale: 1,
        transformOrigin: "center top"
    });

    const st = ScrollTrigger.create({
        trigger: container,
        start: "top center",
        end: "bottom center",
        scrub: 1,
        onUpdate: (self) => {
            const progress = self.progress;
            const scale = gsap.utils.interpolate(1, targetScale, progress);
            gsap.set(card, {
                scale: Math.max(scale, targetScale),
                transformOrigin: "center top"
            });
        }
    });

    return () => {
        st.kill();
    };
  }, [index, totalCards]);

  return (
    <div ref={containerRef} style={{ height: '100%' }}>
      <div 
        ref={cardRef}
        className="feature-card"
        style={{ height: '100%', margin: 0 }}
      >
        {icon}
        <h3 className="feature-title">{title}</h3>
        <p className="feature-text">{desc}</p>
      </div>
    </div>
  );
}

function SecurityAnimation() {
  const [isLocked, setIsLocked] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLocked(prev => !prev);
    }, 2500); // Toggle every 2.5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '280px', height: '280px' }}>
      {/* Outer spinning dashed ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '1px dashed rgba(255,255,255,0.15)',
          borderTop: '2px solid rgba(255,255,255,0.4)',
          borderBottom: '2px solid rgba(255,255,255,0.4)'
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner spinning ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: '75%',
          height: '75%',
          borderRadius: '50%',
          border: '1px dashed rgba(255,255,255,0.2)',
          borderLeft: '2px solid rgba(255,255,255,0.6)'
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Pulsing Lock Icon that flips on state change */}
      <motion.div
        animate={{ 
          rotateY: isLocked ? 0 : 180,
          scale: isLocked ? 1 : 1.1,
          filter: isLocked ? 'drop-shadow(0 0 10px rgba(255,255,255,0.3))' : 'drop-shadow(0 0 15px rgba(255,255,255,0.1))'
        }}
        transition={{ duration: 0.6, type: "spring", stiffness: 80, damping: 15 }}
      >
        {isLocked ? (
          <Lock size={80} color="var(--text-primary)" strokeWidth={1} />
        ) : (
          <div style={{ transform: 'rotateY(180deg)' }}>
            <LockOpen size={80} color="var(--text-secondary)" strokeWidth={1} />
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default App;
