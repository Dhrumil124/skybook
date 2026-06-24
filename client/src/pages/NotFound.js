import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #e8f0fe, #f8fafc)', padding: '40px 20px' }}>
    <div style={{ textAlign: 'center', maxWidth: '480px' }}>
      <div style={{ fontSize: '8rem', fontFamily: 'Sora, sans-serif', fontWeight: 900, color: '#e2e8f0', lineHeight: 1, marginBottom: '8px' }}>404</div>
      <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✈️</div>
      <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: '#1e293b', marginBottom: '12px' }}>Flight Not Found</h2>
      <p style={{ color: '#64748b', marginBottom: '32px', lineHeight: 1.6 }}>Looks like this page took off without us. Let's get you back on track!</p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" style={{ background: 'linear-gradient(135deg, #0057b8, #003d82)', color: 'white', textDecoration: 'none', padding: '14px 28px', borderRadius: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <i className="fas fa-home"></i> Go Home
        </Link>
        <Link to="/search" style={{ background: 'white', color: '#0057b8', textDecoration: 'none', padding: '14px 28px', borderRadius: '12px', fontWeight: 700, border: '2px solid #0057b8', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <i className="fas fa-search"></i> Search Flights
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
