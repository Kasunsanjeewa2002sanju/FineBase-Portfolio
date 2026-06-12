import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Users, Briefcase, Award } from 'lucide-react';

const Clients = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "CTO, GlobalTech",
      text: "FineBase transformed our legacy infrastructure into a high-performance cloud ecosystem. Their expertise in digital strategy is unparalleled.",
      rating: 5
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Founder, InnovateHQ",
      text: "The team at FineBase doesn't just deliver code; they deliver solutions. Our user engagement tripled within months of launching the new platform.",
      rating: 5
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Director, NexaRetail",
      text: "Working with FineBase was a seamless experience. They understood our business goals and translated them into a robust system integration.",
      rating: 4
    }
  ];

  const clientLogos = [
    "GlobalTech", "InnovateHQ", "NexaRetail", "BrightScale", "PrimeLogistics", "CloudSync"
  ];

  return (
    <div className="clients-page section-padding">
      <div className="container">
        {/* Intro */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Trusted by Industry Leaders</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
            We've partnered with companies ranging from ambitious startups to Fortune 500 enterprises to build the future of business technology.
          </p>
        </div>

        {/* Stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '2rem',
          marginBottom: '6rem'
        }}>
          {[
            { icon: <Users size={32} />, label: "Happy Clients", value: "200+" },
            { icon: <Briefcase size={32} />, label: "Projects Completed", value: "450+" },
            { icon: <Award size={32} />, label: "Industry Awards", value: "15" },
            { icon: <Star size={32} />, label: "Success Rate", value: "99%" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={{ 
                textAlign: 'center', 
                padding: '2rem', 
                borderRadius: '1.5rem', 
                background: 'var(--bg-soft)',
                border: '1px solid #e2e8f0'
              }}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{stat.value}</h2>
              <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Logos Grid */}
        <div style={{ marginBottom: '6rem' }}>
          <h3 style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
            Our Strategic Partners
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '3rem', 
            alignItems: 'center',
            opacity: 0.6
          }}>
            {clientLogos.map((logo, idx) => (
              <div key={idx} style={{ 
                textAlign: 'center', 
                fontSize: '1.5rem', 
                fontWeight: 700, 
                color: 'var(--text-muted)',
                filter: 'grayscale(100%)'
              }}>
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div style={{ backgroundColor: 'var(--bg-purple-tint)', padding: '5rem 3rem', borderRadius: '3rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Client Success Stories</h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2.5rem' 
          }}>
            {testimonials.map((t) => (
              <motion.div 
                key={t.id} 
                className="card"
                whileHover={{ scale: 1.02 }}
                style={{ position: 'relative', pt: '3rem' }}
              >
                <div style={{ 
                  position: 'absolute', 
                  top: '-15px', 
                  left: '2rem', 
                  background: 'var(--secondary)', 
                  color: 'white', 
                  padding: '0.75rem', 
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <Quote size={24} />
                </div>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem', color: '#fbbf24' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? "#fbbf24" : "none"} />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                  "{t.text}"
                </p>
                <div>
                  <h4 style={{ fontWeight: 700 }}>{t.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div style={{ textAlign: 'center', marginTop: '6rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Want to Be Our Next Success Story?</h2>
          <button className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
            Partner With Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Clients;
