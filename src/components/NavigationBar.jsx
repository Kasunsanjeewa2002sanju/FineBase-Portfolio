import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, X } from 'lucide-react';
import { toggleMenu, closeMenu } from '../redux/slices/navigationSlice';
import { motion, AnimatePresence } from 'framer-motion';

const NavigationBar = () => {
  const { activePage, isMenuOpen } = useSelector((state) => state.navigation);
  const dispatch = useDispatch();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Clients', path: '/clients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="glass-effect sticky-nav" style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 1000, 
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        width: '100%' 
      }}>
        <NavLink to="/" onClick={() => dispatch(closeMenu())} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Outfit' }}>
            FineBase
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => isActive ? 'active-link' : ''}
              style={({ isActive }) => ({
                fontWeight: 600,
                fontSize: '0.95rem',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                position: 'relative',
                padding: '0.5rem 0'
              })}
            >
              {link.name}
              {activePage === (link.path === '/' ? 'home' : link.path.substring(1)) && (
                <motion.div
                  layoutId="underline"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'var(--primary)',
                    borderRadius: '2px'
                  }}
                />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle" 
          onClick={() => dispatch(toggleMenu())}
          style={{ display: 'none', color: 'var(--text-main)' }}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu glass-effect"
            style={{
              position: 'fixed',
              top: 'var(--nav-height)',
              left: 0,
              right: 0,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              zIndex: 999,
              borderBottom: '1px solid var(--glass-border)'
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => dispatch(closeMenu())}
                style={({ isActive }) => ({
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--primary)' : 'var(--text-main)',
                  textAlign: 'center'
                })}
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}} />
    </header>
  );
};

export default NavigationBar;
