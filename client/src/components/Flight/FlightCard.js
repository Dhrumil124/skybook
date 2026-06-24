import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const AIRLINE_COLORS = {
  'Air India': '#e30613',
  'IndiGo': '#0056a3',
  'SpiceJet': '#e4001e',
  'Vistara': '#6b2f8c',
  'Go First': '#0057a8',
};

const CLASS_COLORS = {
  'Economy': { bg: '#dcfce7', color: '#166534' },
  'Business': { bg: '#dbeafe', color: '#1e40af' },
  'First Class': { bg: '#fef3c7', color: '#92400e' },
};

const FlightCard = ({ flight, showBookButton = true }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBook = () => {
    if (!user) {
      toast.info('Please login to book a flight');
      navigate('/login');
      return;
    }
    navigate(`/book/${flight._id}`);
  };

  const cls = CLASS_COLORS[flight.class] || CLASS_COLORS['Economy'];
  const airlineColor = AIRLINE_COLORS[flight.airline] || '#0057b8';

  return (
    <div className="flight-card fade-in-up">
      <div className="row align-items-center g-3">
        {/* Airline Info */}
        <div className="col-md-2 col-4">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '12px',
              background: `${airlineColor}15`, display: 'flex', alignItems: 'center',
              justifyContent: 'center', border: `2px solid ${airlineColor}25`
            }}>
              {flight.airlineLogo ? (
                <img src={flight.airlineLogo} alt={flight.airline}
                  style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
              ) : null}
              <i className="fas fa-plane" style={{ color: airlineColor, fontSize: '1.2rem', display: flight.airlineLogo ? 'none' : 'block' }}></i>
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: airlineColor, textAlign: 'center' }}>{flight.airline}</div>
            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{flight.flightNumber}</div>
          </div>
        </div>

        {/* Departure */}
        <div className="col-md-2 col-4 text-center">
          <div className="flight-time">{flight.departureTime}</div>
          <div className="flight-code">{flight.sourceCode}</div>
          <div className="flight-city">{flight.source}</div>
        </div>

        {/* Duration */}
        <div className="col-md-3 col-4 text-center">
          <div className="duration-line">
            <i className="fas fa-clock" style={{ fontSize: '0.8rem', color: '#94a3b8' }}></i>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', whiteSpace: 'nowrap' }}>{flight.duration}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6px' }}>
            <i className="fas fa-plane" style={{ color: '#0057b8', transform: 'rotate(0deg)' }}></i>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '4px' }}>Non-stop</div>
        </div>

        {/* Arrival */}
        <div className="col-md-2 col-4 text-center">
          <div className="flight-time">{flight.arrivalTime}</div>
          <div className="flight-code">{flight.destinationCode}</div>
          <div className="flight-city">{flight.destination}</div>
        </div>

        {/* Price & Book */}
        <div className="col-md-3 col-8">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>₹</span>
              <span className="price-tag">{flight.price.toLocaleString()}</span>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>/person</span>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="badge-class" style={{ background: cls.bg, color: cls.color }}>{flight.class}</span>
              <span style={{
                fontSize: '0.72rem', padding: '3px 8px', borderRadius: '20px',
                background: flight.availableSeats > 20 ? '#dcfce7' : flight.availableSeats > 5 ? '#fef3c7' : '#fee2e2',
                color: flight.availableSeats > 20 ? '#166534' : flight.availableSeats > 5 ? '#92400e' : '#991b1b',
                fontWeight: 600
              }}>
                {flight.availableSeats} seats
              </span>
            </div>

            {flight.amenities && flight.amenities.length > 0 && (
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {flight.amenities.slice(0, 3).map(a => (
                  <span key={a} className="amenity-tag">
                    <i className="fas fa-check" style={{ fontSize: '0.6rem' }}></i>
                    {a}
                  </span>
                ))}
              </div>
            )}

            {showBookButton && (
              <button
                className="btn-sky w-100"
                style={{ padding: '10px', justifyContent: 'center', fontSize: '0.875rem' }}
                onClick={handleBook}
                disabled={flight.availableSeats === 0}
              >
                {flight.availableSeats === 0 ? 'Sold Out' : (
                  <><i className="fas fa-ticket-alt"></i> Book Now</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
