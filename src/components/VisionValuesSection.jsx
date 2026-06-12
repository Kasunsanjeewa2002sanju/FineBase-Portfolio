import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { coreValues, headquarters, operatingRegions, vision } from '../data/aboutFineBase';

const VisionValuesSection = () => (
  <section className="section-padding">
    <div className="container">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Vision</h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              lineHeight: '1.8',
              marginBottom: '2rem',
              borderLeft: '3px solid var(--primary)',
              paddingLeft: '1.25rem',
            }}
          >
            {vision}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <div className="card" style={{ padding: '1.25rem' }}>
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--primary)',
                  marginBottom: '0.35rem',
                }}
              >
                {headquarters.label}
              </p>
              <p style={{ fontWeight: 600 }}>{headquarters.location}</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--primary)',
                  marginBottom: '0.35rem',
                }}
              >
                {operatingRegions.label}
              </p>
              <p style={{ fontWeight: 600 }}>{operatingRegions.regions}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Core Values</h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {coreValues.map((value) => (
              <li
                key={value.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '1rem 1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-soft)',
                }}
              >
                <CheckCircle2
                  size={20}
                  color="var(--secondary)"
                  style={{ flexShrink: 0, marginTop: '2px' }}
                />
                <div>
                  <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{value.title}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {value.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

export default VisionValuesSection;
