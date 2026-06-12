import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Eye,
  FlaskConical,
  Globe2,
  MapPin,
  RefreshCw,
  Target,
} from 'lucide-react';
import {
  coreValues,
  headquarters,
  operatingRegions,
  vision,
  whyFineBase,
} from '../data/aboutFineBase';

const valueIcons = {
  innovation: FlaskConical,
  excellence: Award,
  transparency: Eye,
  longTerm: Target,
  learning: BookOpen,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SectionHeader = ({ title, subtitle }) => (
  <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
    <h2 style={{ fontSize: '2.5rem', marginBottom: subtitle ? '1rem' : 0 }}>{title}</h2>
    {subtitle && (
      <p style={{ color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto', fontSize: '1.05rem' }}>
        {subtitle}
      </p>
    )}
    <div
      style={{
        width: '60px',
        height: '4px',
        background: 'var(--primary)',
        margin: '1.25rem auto 0',
      }}
    />
  </div>
);

const AboutDetails = () => (
  <>
    {/* Vision */}
    <section style={{ backgroundColor: 'var(--bg-soft)', padding: '5rem 0' }}>
      <div className="container">
        <SectionHeader title="Our Vision" />
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '2.5rem 3rem',
            borderLeft: '4px solid var(--primary)',
            background: '#fff',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-lg)',
            fontSize: '1.35rem',
            lineHeight: '1.8',
            color: 'var(--text-main)',
            fontStyle: 'italic',
          }}
        >
          &ldquo;{vision}&rdquo;
        </motion.blockquote>
      </div>
    </section>

    {/* Core Values */}
    <section className="section-padding">
      <div className="container">
        <SectionHeader
          title="Core Values"
          subtitle="The principles that guide how we build, partner, and grow."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {coreValues.map((value) => {
            const Icon = valueIcons[value.icon];
            return (
              <motion.div
                key={value.title}
                className="card"
                variants={itemVariants}
                style={{ textAlign: 'center', padding: '2rem 1.5rem' }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    backgroundColor: 'var(--bg-purple-tint)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem',
                  }}
                >
                  <Icon size={24} color="var(--primary)" />
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>{value.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.65' }}>
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>

    {/* Why FineBase */}
    <section style={{ backgroundColor: 'var(--bg-purple-tint)', padding: '5rem 0' }}>
      <div className="container">
        <SectionHeader title={whyFineBase.title} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem', lineHeight: '1.7' }}>
              {whyFineBase.lead}
            </p>
            {whyFineBase.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                style={{
                  color: 'var(--text-muted)',
                  fontSize: '1.05rem',
                  lineHeight: '1.8',
                  marginBottom: '1.25rem',
                }}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card"
            style={{ padding: '2rem' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.5rem',
              }}
            >
              <RefreshCw size={22} color="var(--primary)" />
              <h3 style={{ fontSize: '1.15rem' }}>The FineBase Cycle</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {whyFineBase.cycle.map((item, index) => (
                <div
                  key={item.step}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    paddingBottom: index < whyFineBase.cycle.length - 1 ? '1rem' : 0,
                    borderBottom:
                      index < whyFineBase.cycle.length - 1 ? '1px solid var(--bg-soft)' : 'none',
                  }}
                >
                  <span
                    style={{
                      minWidth: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                      color: '#fff',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.step}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Global Presence */}
    <section className="section-padding">
      <div className="container">
        <SectionHeader
          title="Global Presence"
          subtitle="Rooted in Sri Lanka, delivering solutions across borders."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            maxWidth: '760px',
            margin: '0 auto',
          }}
        >
          <motion.div className="card" variants={itemVariants} style={{ padding: '2rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                backgroundColor: 'var(--bg-purple-tint)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <MapPin size={24} color="var(--primary)" />
            </div>
            <p
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--primary)',
                marginBottom: '0.5rem',
              }}
            >
              {headquarters.label}
            </p>
            <h3 style={{ fontSize: '1.35rem' }}>{headquarters.location}</h3>
          </motion.div>

          <motion.div className="card" variants={itemVariants} style={{ padding: '2rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                backgroundColor: 'var(--bg-purple-tint)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <Globe2 size={24} color="var(--primary)" />
            </div>
            <p
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--primary)',
                marginBottom: '0.5rem',
              }}
            >
              {operatingRegions.label}
            </p>
            <h3 style={{ fontSize: '1.35rem' }}>{operatingRegions.regions}</h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </>
);

export default AboutDetails;
