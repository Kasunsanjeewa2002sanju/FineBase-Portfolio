import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '60vh', 
      textAlign: 'center' 
    }}>
      <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
        <AlertTriangle size={64} />
      </div>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        Oops! The page you're looking for doesn't exist.
      </h2>
      <NavLink to="/" className="btn btn-primary">
        <Home size={18} /> Back to Home
      </NavLink>
    </div>
  );
};

export default NotFound;
