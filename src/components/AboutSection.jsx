import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Briefcase, FlaskConical } from 'lucide-react';
import { motion } from 'framer-motion';
import { aboutPillars, aboutClosing } from '../data/aboutFineBase';

const pillarIcons = {
  services: Briefcase,
  research: FlaskConical,
};

const AboutSection = ({ showLearnMore = false }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="section-padding">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ maxWidth: '900px', margin: '0 auto' }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              marginBottom: '2.5rem',
            }}
          >
            {aboutPillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <motion.div key={pillar.title} className="card" variants={itemVariants}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '14px',
                      backgroundColor: 'var(--bg-purple-tint)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <Icon size={28} color="var(--primary)" />
                  </div>
                  <h3 style={{ marginBottom: '0.75rem' }}>{pillar.title}</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            variants={itemVariants}
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              lineHeight: '1.8',
              textAlign: 'center',
              marginBottom: showLearnMore ? '2rem' : 0,
            }}
          >
            {aboutClosing}
          </motion.p>

          {showLearnMore && (
            <motion.div variants={itemVariants} style={{ textAlign: 'center' }}>
              <NavLink to="/about" className="btn btn-outline">
                Learn More About Us <ArrowRight size={18} />
              </NavLink>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
