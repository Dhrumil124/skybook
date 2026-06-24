import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bookingAPI } from '../utils/api';
import { toast } from 'react-toastify';

const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Yes Bank', 'IndusInd Bank'];

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '', type: '' });
  const [upiPaid, setUpiPaid] = useState(false);

  useEffect(() => {
    if (!state?.flight) { navigate('/search'); }
  }, [state]);

  if (!state?.flight) return null;
  const { flight, passengers, travelDate, totalAmount, contact } = state;

  const detectCardType = (num) => {
    if (/^4/.test(num)) return 'visa';
    if (/^5[1-5]/.test(num)) return 'mastercard';
    if (/^3[47]/.test(num)) return 'amex';
    if (/^6/.test(num)) return 'rupay';
    return '';
  };

  const handleCardNumber = (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    val = val.replace(/(.{4})/g, '$1 ').trim();
    const raw = val.replace(/\s/g, '');
    setCard({ ...card, number: val, type: detectCardType(raw) });
  };

  const handleExpiry = (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) val = val.substring(0, 2) + '/' + val.substring(2);
    setCard({ ...card, expiry: val });
  };

  const validateAndPay = () => {
    if (tab === 'upi') {
      if (!upiPaid && !upiId.match(/^[\w.-]+@[\w]+$/)) { toast.error('Enter a valid UPI ID'); return false; }
    } else if (tab === 'card') {
      if (card.number.replace(/\s/g, '').length < 16) { toast.error('Enter valid 16-digit card number'); return false; }
      if (!card.name.trim()) { toast.error('Enter card holder name'); return false; }
      if (!card.expiry.match(/^\d{2}\/\d{2}$/)) { toast.error('Enter valid expiry date (MM/YY)'); return false; }
      if (card.cvv.length < 3) { toast.error('Enter valid CVV'); return false; }
    } else if (tab === 'netbanking') {
      if (!selectedBank) { toast.error('Please select a bank'); return false; }
    }
    return true;
  };

  const handlePayment = async () => {
    if (!validateAndPay()) return;
    setProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(r => setTimeout(r, 2000));
      const res = await bookingAPI.create({
        flightId: flight._id,
        passengers,
        travelDate,
        paymentMethod: tab === 'upi' ? 'UPI' : tab === 'card' ? 'Card' : 'NetBanking',
        contactEmail: contact.email,
        contactPhone: contact.phone
      });
      toast.success('Payment successful! Booking confirmed 🎉');
      navigate('/confirmation', { state: { booking: res.data.booking } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const cardIcons = { visa: '💳', mastercard: '💳', amex: '💳', rupay: '💳' };

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontSize: '1.8rem' }}><i className="fas fa-credit-card" style={{ marginRight: '12px' }}></i>Secure Payment</h1>
          <p>Complete your booking for {flight.source} → {flight.destination}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 12px' }}>
        <div className="row g-4">
          {/* Payment Form */}
          <div className="col-md-8">
            {/* Payment Tabs */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <h5 style={{ fontWeight: 700, marginBottom: '20px', color: '#1e293b' }}>Select Payment Method</h5>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
                {[
                  { id: 'upi', label: 'UPI', icon: 'fa-qrcode' },
                  { id: 'card', label: 'Card', icon: 'fa-credit-card' },
                  { id: 'netbanking', label: 'Net Banking', icon: 'fa-university' }
                ].map(t => (
                  <button key={t.id} type="button" onClick={() => setTab(t.id)}
                    className={`payment-tab-btn ${tab === t.id ? 'active' : ''}`}>
                    <i className={`fas ${t.icon}`}></i>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* UPI */}
              {tab === 'upi' && (
                <div className="sky-form">
                  <div style={{ marginBottom: '20px' }}>
                    <label>UPI ID</label>
                    <div style={{ position: 'relative', marginTop: '6px' }}>
                      <i className="fas fa-at" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                      <input type="text" className="form-control" value={upiId}
                        onChange={e => setUpiId(e.target.value)}
                        placeholder="yourname@upi" style={{ paddingLeft: '40px' }} />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '6px' }}>Example: name@okaxis, name@ybl, name@ibl</div>
                  </div>

                  <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '12px' }}>— OR scan QR code —</div>
                    <button type="button" onClick={() => setShowQR(!showQR)} style={{
                      background: showQR ? '#0057b8' : '#e8f0fe', color: showQR ? 'white' : '#0057b8',
                      border: 'none', padding: '10px 24px', borderRadius: '10px',
                      cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem'
                    }}>
                      <i className="fas fa-qrcode" style={{ marginRight: '8px' }}></i>
                      {showQR ? 'Hide QR Code' : 'Show QR Code'}
                    </button>

                    {showQR && (
                      <div className="qr-code-box" style={{ width: '200px', height: '200px', margin: '16px auto', border: '3px solid #e2e8f0', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', flexDirection: 'column', gap: '8px' }}>
                        {/* QR pattern simulation */}
                        <svg viewBox="0 0 100 100" width="160" height="160">
                          <rect width="100" height="100" fill="white"/>
                          {Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => {
                            const fill = (r + c + r * c) % 3 === 0 || (r < 3 && c < 3) || (r < 3 && c > 6) || (r > 6 && c < 3);
                            return fill ? <rect key={`${r}-${c}`} x={c * 10} y={r * 10} width="10" height="10" fill="#1e293b" /> : null;
                          }))}
                          <text x="50" y="92" textAnchor="middle" fontSize="7" fill="#0057b8" fontWeight="bold">SkyBook Pay</text>
                        </svg>
                      </div>
                    )}
                  </div>

                  {!upiPaid ? (
                    <button type="button" onClick={() => { setUpiPaid(true); toast.info('Payment pending confirmation...'); }} style={{
                      width: '100%', background: '#f0fdf4', border: '2px solid #22c55e', color: '#166534',
                      padding: '14px', borderRadius: '12px', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem'
                    }}>
                      <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>I have paid
                    </button>
                  ) : (
                    <div style={{ background: '#f0fdf4', border: '2px solid #22c55e', borderRadius: '12px', padding: '14px', textAlign: 'center', color: '#166534', fontWeight: 700 }}>
                      <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>Payment confirmed! Click "Confirm Booking" below.
                    </div>
                  )}
                </div>
              )}

              {/* Card */}
              {tab === 'card' && (
                <div className="sky-form">
                  {/* Card Preview */}
                  <div className="card-preview" style={{ marginBottom: '24px' }}>
                    <div className="card-chip"></div>
                    <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', letterSpacing: '3px', marginBottom: '12px', minHeight: '28px' }}>
                      {card.number || '•••• •••• •••• ••••'}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.65rem', opacity: 0.7, textTransform: 'uppercase' }}>Card Holder</div>
                        <div style={{ fontWeight: 600 }}>{card.name || 'YOUR NAME'}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.65rem', opacity: 0.7, textTransform: 'uppercase' }}>Expires</div>
                        <div style={{ fontWeight: 600 }}>{card.expiry || 'MM/YY'}</div>
                      </div>
                      <div style={{ fontSize: '1.8rem', opacity: 0.9 }}>
                        {card.type === 'visa' ? '💙' : card.type === 'mastercard' ? '🔴' : card.type === 'rupay' ? '🇮🇳' : card.type === 'amex' ? '💚' : '💳'}
                      </div>
                    </div>
                  </div>

                  {/* Accepted Cards */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    {[['VISA', '#1a1f71', 'white'], ['MasterCard', '#eb001b', 'white'], ['RuPay', '#008000', 'white'], ['AmEx', '#2e77bc', 'white']].map(([name, bg, color]) => (
                      <div key={name} style={{ background: bg, color, padding: '4px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.5px' }}>{name}</div>
                    ))}
                  </div>

                  <div className="row g-3">
                    <div className="col-12">
                      <label>Card Number</label>
                      <input type="text" className="form-control" value={card.number}
                        onChange={handleCardNumber} placeholder="1234 5678 9012 3456" maxLength="19" style={{ marginTop: '6px', fontFamily: 'monospace', letterSpacing: '2px' }} />
                    </div>
                    <div className="col-12">
                      <label>Card Holder Name</label>
                      <input type="text" className="form-control" value={card.name}
                        onChange={e => setCard({ ...card, name: e.target.value.toUpperCase() })}
                        placeholder="AS ON CARD" style={{ marginTop: '6px' }} />
                    </div>
                    <div className="col-md-6">
                      <label>Expiry Date</label>
                      <input type="text" className="form-control" value={card.expiry}
                        onChange={handleExpiry} placeholder="MM/YY" maxLength="5" style={{ marginTop: '6px' }} />
                    </div>
                    <div className="col-md-6">
                      <label>CVV</label>
                      <div style={{ position: 'relative', marginTop: '6px' }}>
                        <input type="password" className="form-control" value={card.cvv}
                          onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').substring(0, 4) })}
                          placeholder="•••" maxLength="4" />
                        <i className="fas fa-question-circle" title="3-digit code on back of card" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', cursor: 'help' }}></i>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking */}
              {tab === 'netbanking' && (
                <div className="sky-form">
                  <label>Select Your Bank</label>
                  <select className="form-select" value={selectedBank}
                    onChange={e => setSelectedBank(e.target.value)} style={{ marginTop: '6px' }}>
                    <option value="">-- Choose Bank --</option>
                    {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  {selectedBank && (
                    <div style={{ background: '#e8f0fe', border: '1px solid #c7d7f8', borderRadius: '10px', padding: '14px', marginTop: '16px', fontSize: '0.875rem', color: '#1e40af' }}>
                      <i className="fas fa-info-circle" style={{ marginRight: '8px' }}></i>
                      You will be redirected to <strong>{selectedBank}</strong>'s secure net banking portal to complete the payment.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Security Note */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', border: '1px solid #e2e8f0', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <i className="fas fa-lock" style={{ color: '#22c55e', fontSize: '1.2rem' }}></i>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1e293b' }}>100% Secure Payment</div>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Your payment information is encrypted using SSL technology. This is a simulated payment for demonstration purposes.</div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-md-4">
            <div style={{ position: 'sticky', top: '90px' }}>
              <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                <h6 style={{ fontWeight: 700, marginBottom: '16px', color: '#1e293b' }}>Order Summary</h6>
                <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '14px', marginBottom: '16px' }}>
                  <div style={{ fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>{flight.airline} · {flight.flightNumber}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', fontWeight: 600 }}>
                    <span>{flight.source} ({flight.sourceCode})</span>
                    <i className="fas fa-plane" style={{ color: '#0057b8' }}></i>
                    <span>{flight.destination} ({flight.destinationCode})</span>
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '6px' }}>
                    {flight.departureTime} → {flight.arrivalTime} · {flight.duration}
                  </div>
                </div>

                <div style={{ fontSize: '0.875rem', color: '#475569', marginBottom: '8px' }}>
                  <i className="fas fa-users" style={{ marginRight: '8px', color: '#0057b8' }}></i>
                  {passengers.length} Passenger{passengers.length > 1 ? 's' : ''}
                </div>
                {passengers.map((p, i) => (
                  <div key={i} style={{ fontSize: '0.8rem', color: '#64748b', paddingLeft: '24px', marginBottom: '4px' }}>
                    {i + 1}. {p.name} ({p.gender}, {p.age} yrs)
                  </div>
                ))}

                <div style={{ borderTop: '1px solid #e2e8f0', marginTop: '16px', paddingTop: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#64748b', marginBottom: '8px' }}>
                    <span>Fare × {passengers.length}</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: '#0057b8' }}>
                    <span>Total</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button onClick={handlePayment} disabled={processing} style={{
                width: '100%', background: processing ? '#94a3b8' : 'linear-gradient(135deg, #22c55e, #16a34a)',
                color: 'white', border: 'none', padding: '18px', borderRadius: '14px',
                fontWeight: 800, fontSize: '1.05rem', cursor: processing ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                boxShadow: processing ? 'none' : '0 6px 20px rgba(34,197,94,0.35)',
                transition: 'all 0.2s'
              }}>
                {processing ? (
                  <><i className="fas fa-spinner fa-spin"></i> Processing Payment...</>
                ) : (
                  <><i className="fas fa-lock"></i> Pay ₹{totalAmount.toLocaleString()}</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
