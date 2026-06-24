import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookingAPI } from '../utils/api';
import { toast } from 'react-toastify';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    setLoading(true);
    bookingAPI.myBookings()
      .then(res => setBookings(res.data.bookings))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancelling(id);
    try {
      await bookingAPI.cancel(id);
      toast.success('Booking cancelled successfully');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancellation failed');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <div className="full-loader"><div className="loader-plane"><i className="fas fa-plane"></i></div></div>;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontSize: '1.8rem' }}><i className="fas fa-ticket-alt" style={{ marginRight: '12px' }}></i>My Bookings</h1>
          <p>View and manage all your flight bookings</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 12px' }}>
        {bookings.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-plane-slash"></i>
            <h4 style={{ color: '#334155', fontWeight: 700, marginBottom: '8px' }}>No bookings yet</h4>
            <p style={{ marginBottom: '24px' }}>You haven't booked any flights. Search and book your first flight!</p>
            <Link to="/search" className="btn-sky" style={{ textDecoration: 'none' }}>
              <i className="fas fa-search"></i> Search Flights
            </Link>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '20px', color: '#64748b', fontSize: '0.9rem' }}>
              Showing {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
            </div>
            {bookings.map(booking => {
              const f = booking.flight;
              const statusMap = {
                'Confirmed': { cls: 'status-confirmed', icon: 'fa-check-circle', label: 'Confirmed' },
                'Cancelled': { cls: 'status-cancelled', icon: 'fa-times-circle', label: 'Cancelled' },
                'Pending': { cls: 'status-pending', icon: 'fa-clock', label: 'Pending' }
              };
              const status = statusMap[booking.bookingStatus] || statusMap['Pending'];

              return (
                <div key={booking._id} style={{
                  background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0',
                  marginBottom: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  transition: 'all 0.2s'
                }}>
                  {/* Card Header */}
                  <div style={{ background: '#f8fafc', padding: '14px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#0057b8' }}>{booking.bookingId}</span>
                      <span className={status.cls}><i className={`fas ${status.icon}`} style={{ marginRight: '4px' }}></i>{status.label}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Booked on {new Date(booking.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '20px 24px' }}>
                    {f ? (
                      <div className="row align-items-center g-3">
                        <div className="col-md-5">
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <div style={{ minWidth: '100px', textAlign: 'center' }}>
                              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#1e293b' }}>{f.departureTime}</div>
                              <div style={{ fontWeight: 700, color: '#64748b' }}>{f.sourceCode}</div>
                              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{f.source}</div>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center', color: '#94a3b8' }}>
                              <div style={{ fontSize: '0.75rem', marginBottom: '4px' }}>{f.duration}</div>
                              <i className="fas fa-plane" style={{ color: '#0057b8' }}></i>
                            </div>
                            <div style={{ minWidth: '100px', textAlign: 'center' }}>
                              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#1e293b' }}>{f.arrivalTime}</div>
                              <div style={{ fontWeight: 700, color: '#64748b' }}>{f.destinationCode}</div>
                              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{f.destination}</div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '2px' }}>Airline & Flight</div>
                          <div style={{ fontWeight: 700, color: '#1e293b' }}>{f.airline}</div>
                          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{f.flightNumber} · {f.class}</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
                            <i className="fas fa-calendar" style={{ marginRight: '4px', color: '#0057b8' }}></i>
                            {new Date(booking.travelDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        </div>
                        <div className="col-md-2">
                          <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '2px' }}>Passengers</div>
                          <div style={{ fontWeight: 700, color: '#1e293b' }}>{booking.passengers.length} person{booking.passengers.length > 1 ? 's' : ''}</div>
                          <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: '#0057b8', fontSize: '1.1rem', marginTop: '4px' }}>₹{booking.totalAmount.toLocaleString()}</div>
                        </div>
                        <div className="col-md-2">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <Link to={`/ticket/${booking._id}`} style={{
                              background: '#e8f0fe', color: '#0057b8', textDecoration: 'none',
                              padding: '8px 12px', borderRadius: '8px', fontWeight: 600, fontSize: '0.8rem',
                              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }}>
                              <i className="fas fa-ticket-alt"></i> View Ticket
                            </Link>
                            {booking.bookingStatus === 'Confirmed' && (
                              <button onClick={() => handleCancel(booking._id)}
                                disabled={cancelling === booking._id}
                                style={{
                                  background: cancelling === booking._id ? '#f1f5f9' : '#fee2e2',
                                  color: cancelling === booking._id ? '#94a3b8' : '#991b1b',
                                  border: 'none', padding: '8px 12px', borderRadius: '8px',
                                  fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                                }}>
                                {cancelling === booking._id ? <><i className="fas fa-spinner fa-spin"></i> Cancelling</> : <><i className="fas fa-times"></i> Cancel</>}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p style={{ color: '#94a3b8' }}>Flight details unavailable</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
