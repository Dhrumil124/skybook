import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bookingAPI } from '../utils/api';
import { toast } from 'react-toastify';

const TicketPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const ticketRef = useRef();

  useEffect(() => {
    bookingAPI.getById(bookingId)
      .then(res => setBooking(res.data.booking))
      .catch(() => toast.error('Booking not found'))
      .finally(() => setLoading(false));
  }, [bookingId]);

  const handlePrint = () => window.print();

  const handleDownload = () => {
    toast.info('Preparing PDF download...');
    setTimeout(() => {
      try {
        const { jsPDF } = window.jspdf || {};
        if (jsPDF) {
          const doc = new jsPDF();
          const f = booking.flight;
          doc.setFontSize(22);
          doc.setTextColor(0, 87, 184);
          doc.text('SkyBook – Boarding Pass', 105, 20, { align: 'center' });
          doc.setFontSize(11);
          doc.setTextColor(60, 60, 60);
          doc.text(`Booking ID: ${booking.bookingId}`, 20, 35);
          doc.text(`Status: ${booking.bookingStatus}`, 20, 45);
          doc.text(`Airline: ${f.airline} | Flight: ${f.flightNumber}`, 20, 60);
          doc.text(`From: ${f.source} (${f.sourceCode}) → To: ${f.destination} (${f.destinationCode})`, 20, 70);
          doc.text(`Departure: ${f.departureTime} | Arrival: ${f.arrivalTime} | Duration: ${f.duration}`, 20, 80);
          doc.text(`Travel Date: ${new Date(booking.travelDate).toLocaleDateString('en-IN')}`, 20, 90);
          doc.text(`Class: ${f.class}`, 20, 100);
          doc.text('Passengers:', 20, 115);
          booking.passengers.forEach((p, i) => {
            doc.text(`  ${i + 1}. ${p.name} | ${p.gender} | Age: ${p.age} | Seat: ${p.seatNumber || 'N/A'}`, 20, 125 + i * 10);
          });
          const yAmt = 130 + booking.passengers.length * 10;
          doc.text(`Total Amount: Rs. ${booking.totalAmount.toLocaleString()} | Payment: ${booking.paymentMethod}`, 20, yAmt);
          doc.text('Have a safe flight! - SkyBook Team', 105, yAmt + 20, { align: 'center' });
          doc.save(`SkyBook_Ticket_${booking.bookingId}.pdf`);
          toast.success('Ticket downloaded!');
        } else {
          handlePrint();
        }
      } catch (e) {
        handlePrint();
      }
    }, 500);
  };

  if (loading) return <div className="full-loader"><div className="loader-plane"><i className="fas fa-plane"></i></div></div>;
  if (!booking) return <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}><h3>Booking not found</h3><Link to="/my-bookings">← My Bookings</Link></div>;

  const f = booking.flight;

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">
        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
          <Link to="/my-bookings" style={{ color: '#0057b8', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <i className="fas fa-arrow-left"></i> Back to My Bookings
          </Link>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handlePrint} style={{ background: 'white', border: '1.5px solid #e2e8f0', color: '#475569', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fas fa-print"></i> Print
            </button>
            <button onClick={handleDownload} style={{ background: '#0057b8', border: 'none', color: 'white', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <i className="fas fa-download"></i> Download PDF
            </button>
          </div>
        </div>

        {/* Ticket */}
        <div ref={ticketRef} id="ticket-print" style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.12)', border: '1px solid #e2e8f0' }}>
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, #003d82, #0057b8)', padding: '28px 36px', color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-plane" style={{ fontSize: '1.3rem', transform: 'rotate(-45deg)' }}></i>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem' }}>SkyBook</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8, letterSpacing: '1px', textTransform: 'uppercase' }}>Boarding Pass</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.75, marginBottom: '4px' }}>BOOKING REFERENCE</div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '2px' }}>{booking.bookingId}</div>
                  <div style={{ marginTop: '6px' }}>
                    <span style={{ background: booking.bookingStatus === 'Confirmed' ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)', color: booking.bookingStatus === 'Confirmed' ? '#4ade80' : '#fca5a5', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>
                      {booking.bookingStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flight Info */}
            <div style={{ padding: '32px 36px', borderBottom: '2px dashed #e2e8f0' }}>
              <div style={{ marginBottom: '8px', fontSize: '0.8rem', fontWeight: 700, color: '#0057b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {f.airline} · {f.flightNumber} · {f.class}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '2.2rem', color: '#1e293b', lineHeight: 1 }}>{f.departureTime}</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#475569' }}>{f.sourceCode}</div>
                  <div style={{ color: '#64748b', fontSize: '0.875rem' }}>{f.source}</div>
                </div>
                <div style={{ textAlign: 'center', flex: 1, padding: '0 20px' }}>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>{f.duration}</div>
                  <div style={{ position: 'relative', height: '2px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', width: '100%', height: '1px', background: '#e2e8f0' }}></div>
                    <i className="fas fa-plane" style={{ color: '#0057b8', fontSize: '1.2rem', position: 'relative', zIndex: 1 }}></i>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px' }}>Non-stop</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '2.2rem', color: '#1e293b', lineHeight: 1 }}>{f.arrivalTime}</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#475569' }}>{f.destinationCode}</div>
                  <div style={{ color: '#64748b', fontSize: '0.875rem' }}>{f.destination}</div>
                </div>
              </div>
              <div style={{ marginTop: '16px', fontSize: '0.875rem', color: '#64748b', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <span><i className="fas fa-calendar" style={{ marginRight: '6px', color: '#0057b8' }}></i>
                  {new Date(booking.travelDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Passengers */}
            <div style={{ padding: '24px 36px', borderBottom: '2px dashed #e2e8f0' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '14px' }}>PASSENGERS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {booking.passengers.map((p, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <span style={{ fontWeight: 700, color: '#1e293b' }}>{p.name}</span>
                      <span style={{ color: '#64748b', fontSize: '0.85rem', marginLeft: '8px' }}>{p.gender} · {p.age} yrs</span>
                    </div>
                    {p.seatNumber && (
                      <div style={{ background: '#dbeafe', color: '#1e40af', padding: '4px 12px', borderRadius: '20px', fontWeight: 700, fontSize: '0.875rem' }}>
                        <i className="fas fa-chair" style={{ marginRight: '6px', fontSize: '0.75rem' }}></i>
                        Seat {p.seatNumber}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Payment & Contact */}
            <div style={{ padding: '24px 36px', background: '#f8fafc' }}>
              <div className="row g-3">
                {[
                  ['CONTACT EMAIL', booking.contactEmail, 'fa-envelope'],
                  ['CONTACT PHONE', booking.contactPhone, 'fa-phone'],
                  ['PAYMENT METHOD', booking.paymentMethod, 'fa-credit-card'],
                  ['AMOUNT PAID', `₹${booking.totalAmount.toLocaleString()}`, 'fa-rupee-sign'],
                ].map(([label, val, icon]) => (
                  <div key={label} className="col-md-6">
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '4px' }}>
                      <i className={`fas ${icon}`} style={{ marginRight: '6px' }}></i>{label}
                    </div>
                    <div style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.95rem' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div style={{ background: 'linear-gradient(135deg, #003d82, #0057b8)', padding: '16px 36px', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', textAlign: 'center' }}>
              <i className="fas fa-shield-alt" style={{ marginRight: '6px', color: '#ffd700' }}></i>
              This is a simulated ticket for demonstration purposes · SkyBook – Smart Flight Booking &amp; Management System
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          nav, footer, .no-print { display: none !important; }
          body { background: white !important; }
          #ticket-print { max-width: 100% !important; }
        }
      `}</style>
    </div>
  );
};

export default TicketPage;
