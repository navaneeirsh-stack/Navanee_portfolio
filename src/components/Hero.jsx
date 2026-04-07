import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, ArrowRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const Hero = () => {
  return (
    <section className="hero" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-glow"></div>
      <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', gap: '3rem', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 500px', maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ color: 'var(--primary-color)', fontSize: '1.25rem', marginBottom: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>
              Hello, I'm
            </h2>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              {personalData.name}
            </h1>
            <h3 className="gradient-text" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '1.5rem' }}>
              {personalData.title}
            </h3>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.8' }}>
              {personalData.summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                <Mail size={18} color="var(--primary-color)" />
                <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                <Phone size={18} color="var(--primary-color)" />
                <span>{personalData.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                <MapPin size={18} color="var(--primary-color)" />
                <span>{personalData.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                <Globe size={18} color="var(--primary-color)" />
                <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="#experience" className="btn btn-outline">
                Experience
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div style={{
            position: 'relative',
            width: 'clamp(250px, 30vw, 350px)',
            height: 'clamp(250px, 30vw, 350px)',
            borderRadius: '50%',
            padding: '8px',
            background: 'var(--gradient-text)',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
          }}>
            <div style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'var(--bg-color)',
            }}>
              <img 
                src="/navanee.jpg" 
                alt="Profile" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }} 
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
