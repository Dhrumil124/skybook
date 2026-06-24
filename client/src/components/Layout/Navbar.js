import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #003d82 0%, #0057b8 100%)',
      boxShadow: '0 2px 20px rgba(0,61,130,0.3)',
      position: 'sticky', top: 0, zIndex: 1000
    }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0', height: '68px' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              background: 'rgba(255,255,255,0.15)', borderRadius: '10px',
              width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <i className="fas fa-plane" style={{ color: 'white', fontSize: '1.1rem', transform: 'rotate(-45deg)' }}></i>
            </div>
            <div>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: 'white', lineHeight: 1 }}>SkyBook</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Smart Flights</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="d-none d-md-flex">
            <NavLink to="/" label="Home" icon="fa-home" active={isActive('/')} />
            <NavLink to="/search" label="Flights" icon="fa-search" active={isActive('/search')} />
            {user && <NavLink to="/my-bookings" label="My Bookings" icon="fa-ticket-alt" active={isActive('/my-bookings')} />}
            {user?.role === 'admin' && <NavLink to="/admin" label="Admin" icon="fa-cog" active={location.pathname.startsWith('/admin')} accent />}
          </div>

          {/* Auth Buttons */}
          <div className="d-none d-md-flex" style={{ gap: '10px', alignItems: 'center' }}>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  background: 'rgba(255,255,255,0.15)', borderRadius: '10px',
                  padding: '8px 14px', color: 'white', fontSize: '0.875rem', fontWeight: 600
                }}>
                  <i className="fas fa-user-circle" style={{ marginRight: '8px' }}></i>
                  {user.name.split(' ')[0]}
                </div>
                <button onClick={handleLogout} style={{
                  background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white', padding: '8px 16px', borderRadius: '10px',
                  cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600,
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.22)'}
                  onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.12)'}
                >
                  <i className="fas fa-sign-out-alt" style={{ marginRight: '6px' }}></i>Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" style={{
                  color: 'white', textDecoration: 'none', padding: '8px 18px',
                  borderRadius: '10px', fontWeight: 600, fontSize: '0.875rem',
                  background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                  transition: 'all 0.2s'
                }}>Login</Link>
                <Link to="/register" style={{
                  background: '#ff6b35', color: 'white', textDecoration: 'none',
                  padding: '8px 18px', borderRadius: '10px', fontWeight: 600, fontSize: '0.875rem',
                  transition: 'all 0.2s'
                }}>Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="d-md-none" onClick={() => setMenuOpen(!menuOpen)} style={{
            background: 'rgba(255,255,255,0.15)', border: 'none',
            color: 'white', width: '40px', height: '40px',
            borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem'
          }}>
            <i className={`fas fa-${menuOpen ? 'times' : 'bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            background: 'rgba(0,30,70,0.95)', borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: '16px 0 20px'
          }}>
            <MobileLink to="/" label="Home" icon="fa-home" onClick={() => setMenuOpen(false)} />
            <MobileLink to="/search" label="Search Flights" icon="fa-search" onClick={() => setMenuOpen(false)} />
            {user && <MobileLink to="/my-bookings" label="My Bookings" icon="fa-ticket-alt" onClick={() => setMenuOpen(false)} />}
            {user?.role === 'admin' && <MobileLink to="/admin" label="Admin Panel" icon="fa-cog" onClick={() => setMenuOpen(false)} />}
            <div style={{ margin: '12px 16px 0', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '12px', display: 'flex', gap: '10px' }}>
              {user ? (
                <button onClick={() => { handleLogout(); setMenuOpen(false); }} style={{
                  background: '#ff6b35', border: 'none', color: 'white',
                  padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600
                }}>Logout</button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} style={{
                    background: 'rgba(255,255,255,0.15)', color: 'white', textDecoration: 'none',
                    padding: '10px 20px', borderRadius: '10px', fontWeight: 600
                  }}>Login</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} style={{
                    background: '#ff6b35', color: 'white', textDecoration: 'none',
                    padding: '10px 20px', borderRadius: '10px', fontWeight: 600
                  }}>Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ to, label, icon, active, accent }) => (
  <Link to={to} style={{
    color: 'white', textDecoration: 'none', padding: '8px 14px',
    borderRadius: '10px', fontWeight: 600, fontSize: '0.875rem',
    background: active ? 'rgba(255,255,255,0.2)' : accent ? 'rgba(255,107,53,0.3)' : 'transparent',
    border: active ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
    transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px'
  }}>
    <i className={`fas ${icon}`} style={{ fontSize: '0.8rem' }}></i>
    {label}
  </Link>
);

const MobileLink = ({ to, label, icon, onClick }) => (
  <Link to={to} onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: '12px',
    color: 'white', textDecoration: 'none', padding: '12px 20px',
    fontWeight: 500, fontSize: '0.95rem'
  }}>
    <i className={`fas ${icon}`} style={{ width: '20px', opacity: 0.8 }}></i>
    {label}
  </Link>
);

export default Navbar;
