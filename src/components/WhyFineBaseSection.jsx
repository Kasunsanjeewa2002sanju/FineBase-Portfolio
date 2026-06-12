import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { whyFineBase } from '../data/aboutFineBase';

const WhyFineBaseSection = ({ showLearnMore = false }) => (
  <section style={{ backgroundColor: 'var(--bg-soft)', padding: '5rem 0' }}>
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{whyFineBase.title}</h2>
        <div
          style={{
            width: '60px',
            height: '4px',
            background: 'var(--primary)',
            margin: '0 auto',
          }}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.25rem', lineHeight: '1.7' }}>
            {whyFineBase.lead}
          </p>
          {whyFineBase.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: '1.8',
                marginBottom: '1rem',
              }}
            >
              {paragraph}
            </p>
          ))}
          {showLearnMore && (
            <NavLink to="/about" className="btn btn-outline" style={{ marginTop: '0.5rem' }}>
              Our Full Story <ArrowRight size={18} />
            </NavLink>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="card"
          style={{ padding: '2rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <RefreshCw size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.1rem' }}>Continuous Improvement Cycle</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {whyFineBase.cycle.map((item, index) => (
              <div
                key={item.step}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-soft)',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '0.35rem',
                  }}
                >
                  0{index + 1}
                </span>
                <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                  {item.step}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.5' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default WhyFineBaseSection;
