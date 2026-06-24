import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { flightAPI } from '../utils/api';
import { toast } from 'react-toastify';

const emptyPassenger = { name: '', age: '', gender: 'Male' };

const BookingPage = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passengerCount, setPassengerCount] = useState(1);
  const [passengers, setPassengers] = useState([{ ...emptyPassenger }]);
  const [contact, setContact] = useState({ email: user?.email || '', phone: user?.phone || '' });
  const [travelDate, setTravelDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    flightAPI.getById(flightId)
      .then(res => setFlight(res.data.flight))
      .catch(() => { toast.error('Flight not found'); navigate('/search'); })
      .finally(() => setLoading(false));
  }, [flightId]);

  const updatePassengerCount = (n) => {
    n = Math.max(1, Math.min(9, n));
    setPassengerCount(n);
    setPassengers(Array.from({ length: n }, (_, i) => passengers[i] || { ...emptyPassenger }));
  };

  const updatePassenger = (index, field, value) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleProceed = (e) => {
    e.preventDefault();
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name.trim()) { toast.error(`Enter name for Passenger ${i + 1}`); return; }
      if (!p.age || p.age < 1 || p.age > 120) { toast.error(`Enter valid age for Passenger ${i + 1}`); return; }
    }
    if (!contact.email || !contact.phone) { toast.error('Please enter contact details'); return; }

    navigate('/payment', {
      state: {
        flight,
        passengers,
        travelDate,
        totalAmount: flight.price * passengers.length,
        contact
      }
    });
  };

  if (loading) return (
    <div className="full-loader">
      <div className="loader-plane"><i className="fas fa-plane"></i></div>
    </div>
  );

  if (!flight) return null;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontSize: '1.8rem' }}><i className="fas fa-ticket-alt" style={{ marginRight: '12px' }}></i>Book Your Flight</h1>
          <p>{flight.airline} · {flight.flightNumber} · {flight.source} → {flight.destination}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 12px' }}>
        <form onSubmit={handleProceed}>
          <div className="row g-4">
            {/* Left: Passenger Details */}
            <div className="col-md-8">
              {/* Flight Summary */}
              <div className="form-section">
                <div className="form-section-title">
                  <i className="fas fa-plane" style={{ color: '#0057b8' }}></i>Flight Details
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div className="flight-time">{flight.departureTime}</div>
                    <div className="flight-code">{flight.sourceCode}</div>
                    <div className="flight-city">{flight.source}</div>
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', color: '#94a3b8', minWidth: '80px' }}>
                    <div style={{ fontSize: '0.8rem', marginBottom: '4px' }}>{flight.duration}</div>
                    <div style={{ height: '1px', background: '#e2e8f0', position: 'relative' }}>
                      <i className="fas fa-plane" style={{ position: 'absolute', top: '-7px', left: '50%', transform: 'translateX(-50%)', color: '#0057b8', fontSize: '0.8rem' }}></i>
                    </div>
                    <div style={{ fontSize: '0.75rem', marginTop: '4px' }}>Non-stop</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div className="flight-time">{flight.arrivalTime}</div>
                    <div className="flight-code">{flight.destinationCode}</div>
                    <div className="flight-city">{flight.destination}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: '#0057b8', fontSize: '1.1rem' }}>{flight.airline}</div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{flight.flightNumber} · {flight.class}</div>
                  </div>
                </div>
              </div>

              {/* Travel Date */}
              <div className="form-section sky-form">
                <div className="form-section-title">
                  <i className="fas fa-calendar-alt" style={{ color: '#0057b8' }}></i>Travel Date
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <label>Select Travel Date</label>
                    <input type="date" className="form-control" value={travelDate}
                      onChange={e => setTravelDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]} required style={{ marginTop: '6px' }} />
                  </div>
                </div>
              </div>

              {/* Passenger Count */}
              <div className="form-section">
                <div className="form-section-title">
                  <i className="fas fa-users" style={{ color: '#0057b8' }}></i>Number of Passengers
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <button type="button" onClick={() => updatePassengerCount(passengerCount - 1)} style={{ width: '40px', height: '40px', border: '2px solid #e2e8f0', background: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0057b8', fontWeight: 700 }}>−</button>
                  <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '1.5rem', minWidth: '30px', textAlign: 'center' }}>{passengerCount}</span>
                  <button type="button" onClick={() => updatePassengerCount(passengerCount + 1)} style={{ width: '40px', height: '40px', border: '2px solid #e2e8f0', background: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0057b8', fontWeight: 700 }}>+</button>
                  <span style={{ color: '#64748b', fontSize: '0.875rem' }}>Max 9 passengers per booking · {flight.availableSeats} seats available</span>
                </div>
              </div>

              {/* Passenger Forms */}
              {passengers.map((p, i) => (
                <div key={i} className="form-section sky-form">
                  <div className="form-section-title">
                    <i className="fas fa-user" style={{ color: '#0057b8' }}></i>
                    Passenger {i + 1}
                    {i === 0 && <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 400, marginLeft: '8px' }}>(Primary)</span>}
                  </div>
                  <div className="row g-3">
                    <div className="col-md-5">
                      <label>Full Name *</label>
                      <input type="text" className="form-control" value={p.name}
                        onChange={e => updatePassenger(i, 'name', e.target.value)}
                        placeholder="As on ID proof" required style={{ marginTop: '6px' }} />
                    </div>
                    <div className="col-md-3">
                      <label>Age *</label>
                      <input type="number" className="form-control" value={p.age}
                        onChange={e => updatePassenger(i, 'age', e.target.value)}
                        placeholder="Age" min="1" max="120" required style={{ marginTop: '6px' }} />
                    </div>
                    <div className="col-md-4">
                      <label>Gender *</label>
                      <select className="form-select" value={p.gender}
                        onChange={e => updatePassenger(i, 'gender', e.target.value)} style={{ marginTop: '6px' }}>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              {/* Contact Details */}
              <div className="form-section sky-form">
                <div className="form-section-title">
                  <i className="fas fa-address-book" style={{ color: '#0057b8' }}></i>Contact Details
                </div>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label>Email Address *</label>
                    <input type="email" className="form-control" value={contact.email}
                      onChange={e => setContact({ ...contact, email: e.target.value })}
                      placeholder="For booking confirmation" required style={{ marginTop: '6px' }} />
                  </div>
                  <div className="col-md-6">
                    <label>Phone Number *</label>
                    <input type="tel" className="form-control" value={contact.phone}
                      onChange={e => setContact({ ...contact, phone: e.target.value })}
                      placeholder="10-digit mobile" required style={{ marginTop: '6px' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Price Summary */}
            <div className="col-md-4">
              <div style={{ position: 'sticky', top: '90px' }}>
                <div className="form-section" style={{ marginBottom: 0 }}>
                  <div className="form-section-title" style={{ marginBottom: '16px' }}>
                    <i className="fas fa-receipt" style={{ color: '#0057b8' }}></i>Price Summary
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#475569' }}>
                      <span>Base Fare × {passengerCount}</span>
                      <span>₹{(flight.price * passengerCount).toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#475569' }}>
                      <span>Taxes & Fees</span>
                      <span style={{ color: '#22c55e' }}>Included</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#475569' }}>
                      <span>Convenience Fee</span>
                      <span style={{ color: '#22c55e' }}>FREE</span>
                    </div>
                    <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, fontSize: '1rem' }}>Total Amount</span>
                      <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#0057b8' }}>₹{(flight.price * passengerCount).toLocaleString()}</span>
                    </div>
                  </div>

                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px', margin: '16px 0', fontSize: '0.8rem', color: '#166534' }}>
                    <i className="fas fa-check-circle" style={{ marginRight: '6px' }}></i>
                    You save ₹{Math.floor(flight.price * 0.1 * passengerCount).toLocaleString()} vs. airport counter
                  </div>

                  <button type="submit" style={{
                    width: '100%', background: 'linear-gradient(135deg, #0057b8, #003d82)',
                    color: 'white', border: 'none', padding: '16px', borderRadius: '12px',
                    fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 4px 16px rgba(0,87,184,0.3)'
                  }}>
                    <i className="fas fa-credit-card"></i>
                    Proceed to Payment
                  </button>

                  <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.78rem', color: '#94a3b8' }}>
                    <i className="fas fa-lock" style={{ marginRight: '4px' }}></i>
                    Safe & Secure Booking
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
