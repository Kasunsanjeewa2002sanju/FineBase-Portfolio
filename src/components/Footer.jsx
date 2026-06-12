import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, ChevronUp } from 'lucide-react';

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: '#',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ 
      backgroundColor: '#0f172a', 
      color: '#f8fafc', 
      padding: '4rem 0 2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Company Info */}
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff' }}>FineBase</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1.5rem', maxWidth: '300px' }}>
              PREPARED FOR A BETTER TOMORROW. Providing top-tier business solutions for modern enterprises.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {socialLinks.map(({ label, href, icon }) => (
                <a key={label} href={href} className="social-icon" aria-label={label}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: '#fff' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><NavLink to="/" style={{ color: '#94a3b8' }}>Home</NavLink></li>
              <li><NavLink to="/about" style={{ color: '#94a3b8' }}>About</NavLink></li>
              <li><NavLink to="/services" style={{ color: '#94a3b8' }}>Services</NavLink></li>
              <li><NavLink to="/clients" style={{ color: '#94a3b8' }}>Clients</NavLink></li>
              <li><NavLink to="/contact" style={{ color: '#94a3b8' }}>Contact</NavLink></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: '#fff' }}>Contact Us</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', color: '#94a3b8' }}>
                <MapPin size={18} style={{ color: 'var(--primary-light)' }} />
                <span>123 Innovation Way, Tech City, TC 10101</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', color: '#94a3b8' }}>
                <Phone size={18} style={{ color: 'var(--primary-light)' }} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', color: '#94a3b8' }}>
                <Mail size={18} style={{ color: 'var(--primary-light)' }} />
                <span>info@finebase.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr style={{ border: '0', borderTop: '1px solid #1e293b', marginBottom: '2rem' }} />

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} FineBase. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            style={{ 
              backgroundColor: 'var(--primary)', 
              color: 'white', 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
            }}
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .social-icon { 
          color: #94a3b8; 
          transition: color 0.3s, transform 0.3s;
        }
        .social-icon:hover { 
          color: var(--primary-light); 
          transform: translateY(-3px);
        }
      `}} />
    </footer>
  );
};

export default Footer;
