import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookingAPI } from '../utils/api';
import { toast } from 'react-toastify';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = () => {
    setLoading(true);
    bookingAPI.allBookings()
      .then(res => setBookings(res.data.bookings))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setCancelling(id);
    try {
      await bookingAPI.cancel(id);
      toast.success('Booking cancelled');
      fetchBookings();
      setSelectedBooking(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally { setCancelling(null); }
  };

  const filtered = bookings.filter(b => {
    const s = search.toLowerCase();
    const matchSearch = !s || b.bookingId?.toLowerCase().includes(s) || b.user?.name?.toLowerCase().includes(s) || b.user?.email?.toLowerCase().includes(s) || b.flight?.flightNumber?.toLowerCase().includes(s);
    const matchStatus = !statusFilter || b.bookingStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = bookings.filter(b => b.bookingStatus === 'Confirmed').reduce((s, b) => s + b.totalAmount, 0);
  const confirmed = bookings.filter(b => b.bookingStatus === 'Confirmed').length;
  const cancelled = bookings.filter(b => b.bookingStatus === 'Cancelled').length;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div style={{ padding: '0 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>Admin Panel</div>
        </div>
        <Link to="/admin" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-tachometer-alt"></i>Dashboard</div></Link>
        <Link to="/admin/flights" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-plane"></i>Manage Flights</div></Link>
        <Link to="/admin/bookings" style={{ textDecoration: 'none' }}><div className="nav-item active"><i className="fas fa-ticket-alt"></i>All Bookings</div></Link>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '12px', paddingTop: '12px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-home"></i>Back to Site</div></Link>
        </div>
      </div>

      {/* Content */}
      <div className="admin-content">
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#1e293b', marginBottom: '4px' }}>All Bookings</h2>
          <p style={{ color: '#64748b', margin: 0 }}>Manage all customer bookings</p>
        </div>

        {/* Stats Row */}
        <div className="row g-3 mb-4">
          {[
            { label: 'Total Bookings', value: bookings.length, color: '#0057b8', bg: '#e8f0fe' },
            { label: 'Confirmed', value: confirmed, color: '#22c55e', bg: '#dcfce7' },
            { label: 'Cancelled', value: cancelled, color: '#ef4444', bg: '#fee2e2' },
            { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, color: '#f59e0b', bg: '#fef3c7' },
          ].map((s, i) => (
            <div key={i} className="col-md-3 col-6">
              <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', border: `1px solid #e2e8f0`, borderLeft: `4px solid ${s.color}` }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#1e293b' }}>{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', border: '1px solid #e2e8f0', marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '200px' }}>
            <i className="fas fa-search" style={{ color: '#94a3b8' }}></i>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by booking ID, passenger, flight..."
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }} />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{
            border: '1.5px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px',
            fontSize: '0.875rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none'
          }}>
            <option value="">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Pending">Pending</option>
          </select>
          <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>{filtered.length} results</div>
        </div>

        {/* Table */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}><i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem' }}></i></div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                    {['Booking ID', 'Passenger', 'Route', 'Date', 'Pax', 'Amount', 'Payment', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '14px 14px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(b => (
                    <tr key={b._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0057b8', cursor: 'pointer' }}
                          onClick={() => setSelectedBooking(b)}>
                          {b.bookingId}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1e293b' }}>{b.user?.name || 'N/A'}</div>
                        <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{b.user?.email}</div>
                      </td>
                      <td style={{ padding: '12px 14px', fontSize: '0.875rem', color: '#475569' }}>
                        {b.flight ? `${b.flight.sourceCode} → ${b.flight.destinationCode}` : 'N/A'}
                        {b.flight && <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{b.flight.flightNumber}</div>}
                      </td>
                      <td style={{ padding: '12px 14px', fontSize: '0.85rem', color: '#64748b', whiteSpace: 'nowrap' }}>{new Date(b.travelDate).toLocaleDateString('en-IN')}</td>
                      <td style={{ padding: '12px 14px', textAlign: 'center', fontWeight: 700 }}>{b.passengers?.length}</td>
                      <td style={{ padding: '12px 14px', fontWeight: 700, color: '#1e293b' }}>₹{b.totalAmount.toLocaleString()}</td>
                      <td style={{ padding: '12px 14px', fontSize: '0.82rem', color: '#64748b' }}>{b.paymentMethod}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <span className={b.bookingStatus === 'Confirmed' ? 'status-confirmed' : b.bookingStatus === 'Cancelled' ? 'status-cancelled' : 'status-pending'}>
                          {b.bookingStatus}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button onClick={() => setSelectedBooking(b)} style={{ background: '#e8f0fe', color: '#0057b8', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.78rem' }}>
                            <i className="fas fa-eye"></i>
                          </button>
                          {b.bookingStatus === 'Confirmed' && (
                            <button onClick={() => handleCancel(b._id)} disabled={cancelling === b._id} style={{ background: '#fee2e2', color: '#991b1b', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.78rem' }}>
                              {cancelling === b._id ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-times"></i>}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No bookings found</div>}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedBooking && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={e => e.target === e.currentTarget && setSelectedBooking(null)}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '560px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: '#0057b8', fontSize: '1.2rem' }}>{selectedBooking.bookingId}</div>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Booking Details</div>
              </div>
              <button onClick={() => setSelectedBooking(null)} style={{ background: '#f1f5f9', border: 'none', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', color: '#475569' }}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            {[
              { label: 'Passenger (Primary)', value: `${selectedBooking.user?.name || 'N/A'} (${selectedBooking.user?.email || ''})` },
              { label: 'Phone', value: selectedBooking.user?.phone || selectedBooking.contactPhone || 'N/A' },
              { label: 'Flight', value: selectedBooking.flight ? `${selectedBooking.flight.airline} ${selectedBooking.flight.flightNumber}` : 'N/A' },
              { label: 'Route', value: selectedBooking.flight ? `${selectedBooking.flight.source} → ${selectedBooking.flight.destination}` : 'N/A' },
              { label: 'Travel Date', value: new Date(selectedBooking.travelDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
              { label: 'Amount', value: `₹${selectedBooking.totalAmount.toLocaleString()}` },
              { label: 'Payment Method', value: selectedBooking.paymentMethod },
              { label: 'Status', value: selectedBooking.bookingStatus },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', gap: '12px', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ width: '140px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', flexShrink: 0 }}>{label}</div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{value}</div>
              </div>
            ))}

            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>Passengers</div>
              {selectedBooking.passengers?.map((p, i) => (
                <div key={i} style={{ background: '#f8fafc', borderRadius: '8px', padding: '10px 14px', marginBottom: '6px', fontSize: '0.875rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{i + 1}. {p.name}</strong> · {p.gender} · Age {p.age}</span>
                  {p.seatNumber && <span style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700 }}>Seat {p.seatNumber}</span>}
                </div>
              ))}
            </div>

            {selectedBooking.bookingStatus === 'Confirmed' && (
              <button onClick={() => handleCancel(selectedBooking._id)} disabled={cancelling === selectedBooking._id} style={{ width: '100%', background: '#fee2e2', color: '#991b1b', border: '1.5px solid #fca5a5', padding: '12px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem' }}>
                {cancelling ? <><i className="fas fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>Cancelling...</> : <><i className="fas fa-times-circle" style={{ marginRight: '8px' }}></i>Cancel This Booking</>}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
