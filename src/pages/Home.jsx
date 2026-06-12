import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import WhyFineBaseSection from '../components/WhyFineBaseSection';
import VisionValuesSection from '../components/VisionValuesSection';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="gradient-bg" style={{ padding: '6rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
              <span className="gradient-text">FineBase</span> Solutions
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              fontWeight: 600, 
              color: 'var(--primary)', 
              marginBottom: '2rem',
              letterSpacing: '1px'
            }}>
              PREPARED FOR A BETTER TOMORROW.
            </p>
            <p style={{ 
              fontSize: '1.1rem', 
              color: 'var(--text-muted)', 
              maxWidth: '700px', 
              margin: '0 auto 2.5rem auto',
              lineHeight: '1.6'
            }}>
              We empower industry leaders with cutting-edge technology and strategic consulting to navigate the complexities of a rapidly evolving digital landscape.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <NavLink to="/services" className="btn btn-primary">
                Explore Services <ArrowRight size={18} />
              </NavLink>
              <NavLink to="/contact" className="btn btn-outline">
                Contact Us
              </NavLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About FineBase */}
      <AboutSection showLearnMore />

      <WhyFineBaseSection showLearnMore />

      <VisionValuesSection />

      {/* Capabilities */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-soft)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>What We Deliver</h2>
            <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto' }}></div>
          </div>

          <motion.div
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {[
              {
                icon: <Zap size={32} color="var(--primary)" />,
                title: 'Software Engineering',
                desc: 'Custom applications, cloud infrastructure, and AI solutions built with modern, proven technologies.',
              },
              {
                icon: <TrendingUp size={32} color="var(--primary)" />,
                title: 'Research & Innovation',
                desc: 'Active R&D that keeps our engineering practices ahead of industry trends and client needs.',
              },
              {
                icon: <ShieldCheck size={32} color="var(--primary)" />,
                title: 'Enterprise-Grade Delivery',
                desc: 'Secure, scalable systems designed for long-term performance and transparent collaboration.',
              },
            ].map((feature, idx) => (
              <motion.div key={idx} className="card" variants={itemVariants}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    backgroundColor: 'var(--bg-purple-tint)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                  }}
                >
                  {feature.icon}
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <div className="glass-effect" style={{ 
            padding: '4rem 2rem', 
            borderRadius: '2rem', 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            color: 'white'
          }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Ready to Build Your Future?</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.9 }}>
              Join hundreds of successful companies already partnering with us.
            </p>
            <NavLink to="/contact" className="btn" style={{ 
              backgroundColor: 'white', 
              color: 'var(--primary)',
              padding: '1rem 3rem',
              fontSize: '1.1rem'
            }}>
              Get Started Today
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
