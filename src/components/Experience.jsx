import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" style={{ position: 'relative' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Work Experience
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
          {experienceData.map((exp, index) => (
            <motion.div 
              key={exp.id}
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                <div style={{ 
                  background: 'rgba(59, 130, 246, 0.1)', 
                  padding: '1rem', 
                  borderRadius: '12px',
                  color: 'var(--primary-color)'
                }}>
                  <Briefcase size={28} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: '#fff' }}>{exp.role}</h3>
                      <h4 style={{ color: 'var(--primary-color)', fontSize: '1.125rem', fontWeight: '500' }}>{exp.company}</h4>
                    </div>
                    <span style={{ 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      padding: '0.5rem 1rem', 
                      borderRadius: '20px', 
                      fontSize: '0.875rem',
                      color: 'var(--text-main)',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      {exp.period}
                    </span>
                  </div>
                  
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem', lineHeight: '1.7' }}>
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
