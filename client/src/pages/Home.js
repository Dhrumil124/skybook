import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchForm from '../components/Flight/SearchForm';
import FlightCard from '../components/Flight/FlightCard';
import { flightAPI } from '../utils/api';

const FEATURES = [
  { icon: 'fa-shield-alt', title: 'Secure Booking', desc: 'End-to-end encrypted transactions for safe travel bookings.', color: '#0057b8' },
  { icon: 'fa-bolt', title: 'Instant Confirmation', desc: 'Get your booking confirmed within seconds of payment.', color: '#f59e0b' },
  { icon: 'fa-headset', title: '24/7 Support', desc: 'Round-the-clock customer support for all your queries.', color: '#22c55e' },
  { icon: 'fa-tag', title: 'Best Prices', desc: 'Guaranteed lowest fares on all domestic Indian routes.', color: '#8b5cf6' },
];

const AIRLINES = [
  { name: 'IndiGo', color: '#0056a3', icon: '✈' },
  { name: 'Air India', color: '#e30613', icon: '✈' },
  { name: 'SpiceJet', color: '#e4001e', icon: '✈' },
  { name: 'Vistara', color: '#6b2f8c', icon: '✈' },
  { name: 'Go First', color: '#0057a8', icon: '✈' },
];

const POPULAR_ROUTES = [
  { from: 'Mumbai', to: 'Delhi', price: '₹2,800', time: '2h 15m', fromCode: 'BOM', toCode: 'DEL' },
  { from: 'Delhi', to: 'Bangalore', price: '₹3,500', time: '2h 30m', fromCode: 'DEL', toCode: 'BLR' },
  { from: 'Mumbai', to: 'Goa', price: '₹1,999', time: '1h 15m', fromCode: 'BOM', toCode: 'GOI' },
  { from: 'Chennai', to: 'Mumbai', price: '₹3,200', time: '2h 15m', fromCode: 'MAA', toCode: 'BOM' },
];

const Home = () => {
  const [featuredFlights, setFeaturedFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    flightAPI.search({})
      .then(res => setFeaturedFlights(res.data.flights.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="search-hero">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px', color: 'white' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '30px', padding: '6px 18px', marginBottom: '20px',
              fontSize: '0.85rem', fontWeight: 600
            }}>
              <i className="fas fa-plane" style={{ transform: 'rotate(-45deg)', color: '#ffd700' }}></i>
              India's Smart Flight Booking Platform
            </div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15, marginBottom: '16px' }}>
              Fly Smarter, <span style={{ color: '#ffd700' }}>Book Faster</span>
            </h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.85, maxWidth: '500px', margin: '0 auto 32px' }}>
              Search and book flights across all major Indian cities at the best prices
            </p>
            {/* Stats */}
            <div className="row g-3 justify-content-center mb-4">
              {[['500+', 'Daily Flights'], ['50+', 'Destinations'], ['2M+', 'Happy Travellers'], ['99.9%', 'On-Time Rate']].map(([num, label]) => (
                <div key={label} className="col-6 col-md-3">
                  <div className="stat-badge">
                    <div className="num">{num}</div>
                    <div className="label">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Search Box */}
          <div className="search-box">
            <SearchForm />
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div style={{ padding: '70px 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">Popular Routes</h2>
            <p className="section-subtitle">Explore the most travelled routes across India</p>
          </div>
          <div className="row g-3">
            {POPULAR_ROUTES.map((route, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <Link to={`/search?source=${route.from}&destination=${route.to}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #f8fafc, #e8f0fe)',
                    border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '24px',
                    transition: 'all 0.25s', cursor: 'pointer'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#0057b8'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,87,184,0.12)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: '#1e293b' }}>{route.from}</span>
                      <i className="fas fa-plane" style={{ color: '#0057b8', transform: 'rotate(0deg)' }}></i>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: '#1e293b' }}>{route.to}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748b', fontSize: '0.8rem' }}>
                        <i className="fas fa-clock" style={{ marginRight: '4px' }}></i>{route.time}
                      </span>
                      <span style={{ color: '#0057b8', fontWeight: 700, fontSize: '0.95rem' }}>from {route.price}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '70px 0', background: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">Why Choose SkyBook?</h2>
            <p className="section-subtitle">Everything you need for a seamless travel experience</p>
          </div>
          <div className="row g-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div style={{
                  background: 'white', borderRadius: '16px', padding: '32px 24px',
                  textAlign: 'center', boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  border: '1px solid #e2e8f0', transition: 'all 0.25s',
                  height: '100%'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)'; }}
                >
                  <div style={{
                    width: '64px', height: '64px', background: `${f.color}15`,
                    borderRadius: '16px', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', margin: '0 auto 20px', border: `2px solid ${f.color}25`
                  }}>
                    <i className={`fas ${f.icon}`} style={{ fontSize: '1.5rem', color: f.color }}></i>
                  </div>
                  <h5 style={{ fontWeight: 700, marginBottom: '10px', color: '#1e293b' }}>{f.title}</h5>
                  <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Flights */}
      <div style={{ padding: '70px 0', background: 'white' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 className="section-title">Available Flights</h2>
              <p className="section-subtitle">Browse our latest flight offerings</p>
            </div>
            <Link to="/search" className="btn-sky" style={{ textDecoration: 'none' }}>
              <i className="fas fa-search"></i> View All Flights
            </Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div className="loader-plane" style={{ fontSize: '2rem' }}>
                <i className="fas fa-plane" style={{ color: '#0057b8' }}></i>
              </div>
            </div>
          ) : (
            featuredFlights.map(flight => <FlightCard key={flight._id} flight={flight} />)
          )}
        </div>
      </div>

      {/* Airlines */}
      <div style={{ padding: '60px 0', background: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 className="section-title">Our Airline Partners</h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px' }}>
            {AIRLINES.map(a => (
              <div key={a.name} style={{
                background: 'white', border: '1.5px solid #e2e8f0',
                borderRadius: '12px', padding: '16px 32px',
                display: 'flex', alignItems: 'center', gap: '10px',
                fontWeight: 700, color: a.color, fontSize: '1rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
                <span style={{ fontSize: '1.3rem' }}>{a.icon}</span>
                {a.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #003d82, #0057b8)',
        padding: '80px 0', textAlign: 'center', color: 'white'
      }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '2.2rem', marginBottom: '16px' }}>
            Ready to Take Off?
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.85, marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Book your next flight in under 3 minutes. Best prices guaranteed.
          </p>
          <Link to="/search" style={{
            background: '#ff6b35', color: 'white', textDecoration: 'none',
            padding: '16px 40px', borderRadius: '14px', fontWeight: 700,
            fontSize: '1.05rem', display: 'inline-flex', alignItems: 'center', gap: '10px',
            boxShadow: '0 8px 24px rgba(255,107,53,0.4)'
          }}>
            <i className="fas fa-plane-departure"></i>
            Search Flights Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
