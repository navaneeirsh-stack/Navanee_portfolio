import React from 'react';
import { personalData } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '3rem 0',
      marginTop: '5rem',
      background: 'rgba(13, 17, 23, 0.5)'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>
          {personalData.name}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          {personalData.title} | Driving user engagement through strategic content.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <a href={`mailto:${personalData.email}`} style={{ color: 'var(--text-muted)' }}>Email</a>
          <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>LinkedIn</a>
        </div>
        
        <p style={{ color: '#4b5563', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
