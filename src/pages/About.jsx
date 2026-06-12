import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AboutSection from '../components/AboutSection';
import AboutDetails from '../components/AboutDetails';

const About = () => {
  return (
    <div className="about-page">
      <section className="gradient-bg" style={{ padding: '5rem 0 3rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', marginBottom: '1rem' }}>
              About <span className="gradient-text">FineBase</span>
            </h1>
            <p
              style={{
                color: 'var(--text-muted)',
                maxWidth: '640px',
                margin: '0 auto',
                fontSize: '1.1rem',
                lineHeight: '1.7',
              }}
            >
              Research-driven engineering from Kandy, Sri Lanka serving clients across Asia-Pacific and globally.
            </p>
          </motion.div>
        </div>
      </section>

      <AboutSection />
      <AboutDetails />

      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to work with us?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '560px', margin: '0 auto 2rem' }}>
            Explore our services or get in touch to discuss how FineBase can support your next project.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <NavLink to="/services" className="btn btn-primary">
              View Services <ArrowRight size={18} />
            </NavLink>
            <NavLink to="/contact" className="btn btn-outline">
              Contact Us
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
