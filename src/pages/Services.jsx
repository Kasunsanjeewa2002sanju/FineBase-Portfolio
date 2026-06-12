import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Cloud, 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Lock, 
  Rocket, 
  X 
} from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Cloud Infrastructure",
      icon: <Cloud size={32} />,
      desc: "Scalable cloud solutions designed for maximum uptime and performance.",
      fullDesc: "Our cloud specialists design and manage complex AWS, Azure, and Google Cloud environments tailored to your specific performance and budget requirements. We optimize for elasticity, ensuring your infrastructure grows with your user base without manual intervention.",
      details: ["Multi-cloud strategy", "DevOps automation", "Cost optimization", "Disaster recovery"]
    },
    {
      id: 2,
      title: "Full-Stack Development",
      icon: <Code2 size={32} />,
      desc: "Bespoke web and mobile applications built with modern frameworks.",
      fullDesc: "We build fast, responsive, and secure applications using React, Next.js, Node.js, and other cutting-edge technologies. Our development process focuses on clean architecture, long-term maintainability, and exceptional user experience.",
      details: ["React & Vue experts", "Cross-platform mobile", "API development", "Legacy modernization"]
    },
    {
      id: 3,
      title: "Data Analytics & AI",
      icon: <BarChart3 size={32} />,
      desc: "Transforming raw data into actionable business intelligence.",
      fullDesc: "Leverage the power of your data with our advanced analytics and machine learning solutions. We help you build predictive models, real-time dashboards, and automated insight engines that drive better decision-making.",
      details: ["Predictive modeling", "Data warehousing", "Natural Language Processing", "Business BI reporting"]
    },
    {
      id: 4,
      title: "Cybersecurity",
      icon: <Lock size={32} />,
      desc: "Comprehensive protection for your digital assets and user data.",
      fullDesc: "In an era of increasing digital threats, we provide end-to-end security audits, threat monitoring, and robust encryption implementations. Our goal is to ensure your business remains resilient against cyber attacks.",
      details: ["Penetration testing", "Compliance (GDPR/HIPAA)", "Identity management", "Security training"]
    },
    {
      id: 5,
      title: "Digital Strategy",
      icon: <Rocket size={32} />,
      desc: "Guiding your business through the complexities of digital evolution.",
      fullDesc: "We don't just build technology; we build businesses. Our strategic consultants work with your leadership to align tech investments with long-term business goals, ensuring every dollar spent contributes to growth.",
      details: ["Market analysis", "UX research", "Product roadmap", "Tech stack audit"]
    },
    {
      id: 6,
      title: "System Integration",
      icon: <Layers size={32} />,
      desc: "Seamlessly connecting your software ecosystem for maximum efficiency.",
      fullDesc: "Break down silos within your organization by integrating your ERP, CRM, and internal tools. We create seamless workflows that eliminate manual data entry and reduce operational overhead.",
      details: ["ERP/CRM integration", "Webhook automation", "Custom middleware", "Data synchronization"]
    }
  ];

  return (
    <div className="services-page section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Our Professional Services</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
            We provide a comprehensive suite of digital services designed to help your business excel in the modern marketplace.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2rem' 
        }}>
          {services.map((service) => (
            <motion.div 
              key={service.id}
              layoutId={`service-${service.id}`}
              onClick={() => setSelectedService(service)}
              className="card"
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ 
                color: 'var(--primary)', 
                marginBottom: '1.5rem',
                padding: '1rem',
                borderRadius: '12px',
                background: 'var(--bg-purple-tint)',
                width: 'fit-content'
              }}>
                {service.icon}
              </div>
              <h3 style={{ marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{service.desc}</p>
              <button style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Learn More <Rocket size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div style={{ 
            position: 'fixed', 
            top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(15, 23, 42, 0.4)', 
            backdropFilter: 'blur(8px)',
            zIndex: 2000, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '1rem'
          }} onClick={() => setSelectedService(null)}>
            <motion.div 
              layoutId={`service-${selectedService.id}`}
              style={{ 
                backgroundColor: 'white', 
                padding: '3rem', 
                borderRadius: '2rem', 
                maxWidth: '700px', 
                width: '100%',
                position: 'relative' ,
                boxShadow: 'var(--shadow-xl)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedService(null)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'var(--text-muted)' }}
              >
                <X size={24} />
              </button>

              <div style={{ 
                color: 'var(--primary)', 
                marginBottom: '1.5rem',
                padding: '1rem',
                borderRadius: '12px',
                background: 'var(--bg-purple-tint)',
                width: 'fit-content'
              }}>
                {selectedService.icon}
              </div>
              
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>{selectedService.title}</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '2rem', lineHeight: '1.7' }}>
                {selectedService.fullDesc}
              </p>

              <h4 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Key Offerings:</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '1rem',
                marginBottom: '2.5rem'
              }}>
                {selectedService.details.map((detail, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--secondary)' }}></div>
                    {detail}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  className="btn btn-primary" 
                  onClick={() => {
                    setSelectedService(null);
                    // navigate to contact in real app
                  }}
                >
                  Get a Quote
                </button>
                <button className="btn btn-outline" onClick={() => setSelectedService(null)}>
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Services;
