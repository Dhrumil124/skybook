import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { flightAPI, bookingAPI, authAPI } from '../utils/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ flights: 0, bookings: 0, users: 0, revenue: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      flightAPI.getAll(),
      bookingAPI.allBookings(),
      authAPI.getUsers()
    ]).then(([fRes, bRes, uRes]) => {
      const bookings = bRes.data.bookings;
      const revenue = bookings.filter(b => b.bookingStatus === 'Confirmed').reduce((sum, b) => sum + b.totalAmount, 0);
      setStats({ flights: fRes.data.count, bookings: bookings.length, users: uRes.data.users.length, revenue });
      setRecentBookings(bookings.slice(0, 5));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Flights', value: stats.flights, icon: 'fa-plane', color: '#0057b8', bg: '#e8f0fe' },
    { label: 'Total Bookings', value: stats.bookings, icon: 'fa-ticket-alt', color: '#8b5cf6', bg: '#ede9fe' },
    { label: 'Registered Users', value: stats.users, icon: 'fa-users', color: '#22c55e', bg: '#dcfce7' },
    { label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: 'fa-rupee-sign', color: '#f59e0b', bg: '#fef3c7' },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div style={{ padding: '0 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>Admin Panel</div>
          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>SkyBook Management</div>
        </div>
        <Link to="/admin" style={{ textDecoration: 'none' }}><div className="nav-item active"><i className="fas fa-tachometer-alt"></i>Dashboard</div></Link>
        <Link to="/admin/flights" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-plane"></i>Manage Flights</div></Link>
        <Link to="/admin/bookings" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-ticket-alt"></i>All Bookings</div></Link>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '12px', paddingTop: '12px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-home"></i>Back to Site</div></Link>
        </div>
      </div>

      {/* Content */}
      <div className="admin-content">
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#1e293b', marginBottom: '4px' }}>
            Dashboard Overview
          </h2>
          <p style={{ color: '#64748b' }}>Welcome back, Admin! Here's what's happening with SkyBook.</p>
        </div>

        {/* Stat Cards */}
        <div className="row g-3 mb-4">
          {statCards.map((s, i) => (
            <div key={i} className="col-md-6 col-lg-3">
              <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', borderLeft: `4px solid ${s.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600, marginBottom: '8px' }}>{s.label}</div>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1e293b' }}>{loading ? '—' : s.value}</div>
                  </div>
                  <div style={{ background: s.bg, borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className={`fas ${s.icon}`} style={{ color: s.color, fontSize: '1.2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
          <h5 style={{ fontWeight: 700, marginBottom: '16px', color: '#1e293b' }}>Quick Actions</h5>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/admin/flights" style={{
              background: 'linear-gradient(135deg, #0057b8, #003d82)', color: 'white',
              textDecoration: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem'
            }}>
              <i className="fas fa-plus"></i> Add New Flight
            </Link>
            <Link to="/admin/bookings" style={{
              background: '#f8fafc', color: '#475569', border: '1.5px solid #e2e8f0',
              textDecoration: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem'
            }}>
              <i className="fas fa-list"></i> View All Bookings
            </Link>
            <Link to="/search" style={{
              background: '#f8fafc', color: '#475569', border: '1.5px solid #e2e8f0',
              textDecoration: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem'
            }}>
              <i className="fas fa-eye"></i> View Live Site
            </Link>
          </div>
        </div>

        {/* Recent Bookings */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h5 style={{ fontWeight: 700, color: '#1e293b', margin: 0 }}>Recent Bookings</h5>
            <Link to="/admin/bookings" style={{ color: '#0057b8', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
              View All <i className="fas fa-arrow-right" style={{ fontSize: '0.75rem' }}></i>
            </Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '32px', color: '#94a3b8' }}>
              <i className="fas fa-spinner fa-spin" style={{ fontSize: '1.5rem' }}></i>
            </div>
          ) : recentBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px', color: '#94a3b8' }}>No bookings yet</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    {['Booking ID', 'Passenger', 'Route', 'Date', 'Amount', 'Status'].map(h => (
                      <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map(b => (
                    <tr key={b._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px', fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0057b8' }}>{b.bookingId}</td>
                      <td style={{ padding: '12px', fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{b.user?.name || 'N/A'}</td>
                      <td style={{ padding: '12px', fontSize: '0.85rem', color: '#475569' }}>{b.flight ? `${b.flight.sourceCode} → ${b.flight.destinationCode}` : 'N/A'}</td>
                      <td style={{ padding: '12px', fontSize: '0.85rem', color: '#64748b' }}>{new Date(b.travelDate).toLocaleDateString('en-IN')}</td>
                      <td style={{ padding: '12px', fontWeight: 700, color: '#1e293b' }}>₹{b.totalAmount.toLocaleString()}</td>
                      <td style={{ padding: '12px' }}>
                        <span className={b.bookingStatus === 'Confirmed' ? 'status-confirmed' : b.bookingStatus === 'Cancelled' ? 'status-cancelled' : 'status-pending'}>
                          {b.bookingStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
