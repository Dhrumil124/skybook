import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const ConfirmationPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state?.booking) navigate('/');
  }, [state]);

  if (!state?.booking) return null;
  const { booking } = state;
  const { flight } = booking;

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f0fdf4 0%, #e8f0fe 100%)', padding: '60px 0' }}>
      <div className="container">
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          {/* Success Banner */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{
              width: '90px', height: '90px', background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px', boxShadow: '0 8px 32px rgba(34,197,94,0.35)',
              animation: 'fadeInUp 0.5s ease'
            }}>
              <i className="fas fa-check" style={{ color: 'white', fontSize: '2.5rem' }}></i>
            </div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#1e293b', marginBottom: '8px' }}>
              Booking Confirmed! 🎉
            </h1>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Your flight has been booked. A confirmation has been sent to <strong>{booking.contactEmail}</strong>
            </p>
          </div>

          {/* Booking Card */}
          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,87,184,0.1)', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
            <div style={{ background: 'linear-gradient(135deg, #003d82, #0057b8)', padding: '28px 32px', color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.75, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Booking Reference</div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '2px' }}>{booking.bookingId}</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '10px', padding: '8px 16px', fontSize: '0.875rem', fontWeight: 600 }}>
                  <i className="fas fa-check-circle" style={{ marginRight: '6px', color: '#4ade80' }}></i>
                  Confirmed
                </div>
              </div>
            </div>

            <div style={{ padding: '28px 32px' }}>
              {/* Flight Info */}
              <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
                <div style={{ fontWeight: 700, color: '#0057b8', marginBottom: '12px', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {flight.airline} · {flight.flightNumber}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1e293b' }}>{flight.departureTime}</div>
                    <div style={{ fontWeight: 700, color: '#475569' }}>{flight.sourceCode}</div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{flight.source}</div>
                  </div>
                  <div style={{ textAlign: 'center', color: '#94a3b8' }}>
                    <div style={{ fontSize: '0.8rem', marginBottom: '6px' }}>{flight.duration}</div>
                    <i className="fas fa-plane" style={{ color: '#0057b8', fontSize: '1.3rem' }}></i>
                    <div style={{ fontSize: '0.75rem', marginTop: '4px' }}>Non-stop</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1e293b' }}>{flight.arrivalTime}</div>
                    <div style={{ fontWeight: 700, color: '#475569' }}>{flight.destinationCode}</div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{flight.destination}</div>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid #e2e8f0', marginTop: '16px', paddingTop: '12px', fontSize: '0.85rem', color: '#64748b', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <span><i className="fas fa-calendar" style={{ marginRight: '6px', color: '#0057b8' }}></i>
                    {new Date(booking.travelDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  <span><i className="fas fa-chair" style={{ marginRight: '6px', color: '#0057b8' }}></i>{flight.class}</span>
                </div>
              </div>

              {/* Passengers */}
              <div style={{ marginBottom: '24px' }}>
                <h6 style={{ fontWeight: 700, marginBottom: '12px', color: '#1e293b' }}>
                  <i className="fas fa-users" style={{ marginRight: '8px', color: '#0057b8' }}></i>
                  Passengers ({booking.passengers.length})
                </h6>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {booking.passengers.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', borderRadius: '8px', padding: '10px 14px' }}>
                      <span style={{ fontWeight: 600, color: '#1e293b' }}>{i + 1}. {p.name}</span>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: '#64748b' }}>
                        <span>{p.gender}</span>
                        <span>Age: {p.age}</span>
                        {p.seatNumber && <span style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>Seat {p.seatNumber}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '14px 18px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Paid</div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#166534' }}>₹{booking.totalAmount.toLocaleString()}</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#166534' }}>
                  <div><i className="fas fa-check-circle" style={{ marginRight: '6px' }}></i>Payment Successful</div>
                  <div style={{ opacity: 0.8 }}>{booking.paymentMethod}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to={`/ticket/${booking._id}`} style={{
              flex: 1, background: 'linear-gradient(135deg, #0057b8, #003d82)', color: 'white',
              textDecoration: 'none', padding: '16px', borderRadius: '12px', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              fontSize: '0.95rem', boxShadow: '0 4px 16px rgba(0,87,184,0.3)'
            }}>
              <i className="fas fa-ticket-alt"></i> View & Download Ticket
            </Link>
            <Link to="/my-bookings" style={{
              flex: 1, background: 'white', color: '#0057b8', border: '2px solid #0057b8',
              textDecoration: 'none', padding: '16px', borderRadius: '12px', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-list"></i> My Bookings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
