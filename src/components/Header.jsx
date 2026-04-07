import React, { useState, useEffect } from 'react';
import { personalData } from '../data/portfolioData';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(13, 17, 23, 0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
      padding: scrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif" }}>
          DN<span style={{ color: 'var(--primary-color)' }}>.</span>
        </a>

        <nav style={{ display: 'flex', gap: '2rem' }}>
          <a href="#experience" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-main)' }}>Experience</a>
          <a href="#projects" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-main)' }}>Projects</a>
          <a href="#skills" style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-main)' }}>Skills</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
