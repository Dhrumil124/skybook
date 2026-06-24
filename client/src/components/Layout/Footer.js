import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: 'rgba(255,255,255,0.75)', padding: '60px 0 30px', marginTop: 'auto'
  }}>
    <div className="container">
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{
              background: 'rgba(0,87,184,0.4)', borderRadius: '10px',
              width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <i className="fas fa-plane" style={{ color: '#60a5fa', transform: 'rotate(-45deg)' }}></i>
            </div>
            <div>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: 'white' }}>SkyBook</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Smart Flights</div>
            </div>
          </div>
          <p style={{ fontSize: '0.875rem', lineHeight: 1.7, maxWidth: '260px' }}>
            Your smart travel companion for booking flights across India. Safe, fast, and affordable.
          </p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            {['fa-facebook-f', 'fa-twitter', 'fa-instagram', 'fa-linkedin-in'].map(icon => (
              <a key={icon} href="#" style={{
                width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)',
                borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.85rem',
                transition: 'all 0.2s'
              }}>
                <i className={`fab ${icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="col-md-2">
          <h6 style={{ color: 'white', fontWeight: 700, marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Quick Links</h6>
          {[['/', 'Home'], ['/search', 'Search Flights'], ['/my-bookings', 'My Bookings'], ['/login', 'Login']].map(([to, label]) => (
            <div key={to} style={{ marginBottom: '10px' }}>
              <Link to={to} style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#60a5fa'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
              >
                <i className="fas fa-chevron-right" style={{ fontSize: '0.65rem', marginRight: '6px' }}></i>
                {label}
              </Link>
            </div>
          ))}
        </div>

        <div className="col-md-3">
          <h6 style={{ color: 'white', fontWeight: 700, marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Popular Routes</h6>
          {['Mumbai → Delhi', 'Delhi → Bangalore', 'Chennai → Mumbai', 'Kolkata → Hyderabad', 'Mumbai → Goa'].map(route => (
            <div key={route} style={{ marginBottom: '10px', fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fas fa-plane-departure" style={{ fontSize: '0.75rem', color: '#60a5fa' }}></i>
              {route}
            </div>
          ))}
        </div>

        <div className="col-md-3">
          <h6 style={{ color: 'white', fontWeight: 700, marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Contact</h6>
          {[
            ['fa-map-marker-alt', 'Airport Road, Mumbai, India'],
            ['fa-phone', '+91 1800-SKY-BOOK'],
            ['fa-envelope', 'support@skybook.in'],
            ['fa-clock', '24/7 Customer Support']
          ].map(([icon, text]) => (
            <div key={text} style={{ marginBottom: '12px', display: 'flex', gap: '10px', fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)' }}>
              <i className={`fas ${icon}`} style={{ color: '#60a5fa', width: '16px', marginTop: '2px', flexShrink: 0 }}></i>
              {text}
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ fontSize: '0.8rem', margin: 0 }}>
          © 2024 SkyBook – Smart Flight Booking & Management System. All rights reserved.
        </p>
        <p style={{ fontSize: '0.8rem', margin: 0, color: 'rgba(255,255,255,0.5)' }}>
          Built with <i className="fas fa-heart" style={{ color: '#ef4444' }}></i> for college project demonstration
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
