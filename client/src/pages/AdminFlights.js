import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { flightAPI } from '../utils/api';
import { toast } from 'react-toastify';

const EMPTY_FLIGHT = {
  flightNumber: '', airline: '', airlineLogo: '', source: '', sourceCode: '',
  destination: '', destinationCode: '', departureTime: '', arrivalTime: '',
  duration: '', price: '', totalSeats: 180, availableSeats: 180,
  class: 'Economy', amenities: []
};

const AIRLINES = ['IndiGo', 'Air India', 'SpiceJet', 'Vistara', 'Go First', 'Air Asia', 'Star Air'];
const CITIES = [
  { city: 'Mumbai', code: 'BOM' }, { city: 'Delhi', code: 'DEL' },
  { city: 'Bangalore', code: 'BLR' }, { city: 'Chennai', code: 'MAA' },
  { city: 'Kolkata', code: 'CCU' }, { city: 'Hyderabad', code: 'HYD' },
  { city: 'Goa', code: 'GOI' }, { city: 'Pune', code: 'PNQ' },
  { city: 'Ahmedabad', code: 'AMD' }, { city: 'Jaipur', code: 'JAI' }
];
const AMENITIES_OPTIONS = ['Meal', 'Snacks', 'USB Charging', 'Entertainment', 'Lounge Access', 'Extra Baggage', 'Flat Bed'];

const AdminFlights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editFlight, setEditFlight] = useState(null);
  const [form, setForm] = useState({ ...EMPTY_FLIGHT });
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchFlights(); }, []);

  const fetchFlights = () => {
    setLoading(true);
    flightAPI.getAll()
      .then(res => setFlights(res.data.flights))
      .catch(() => toast.error('Failed to load flights'))
      .finally(() => setLoading(false));
  };

  const openAdd = () => { setEditFlight(null); setForm({ ...EMPTY_FLIGHT }); setShowModal(true); };
  const openEdit = (f) => {
    setEditFlight(f);
    setForm({ ...f, amenities: f.amenities || [] });
    setShowModal(true);
  };

  const handleCityChange = (field, cityName) => {
    const found = CITIES.find(c => c.city === cityName);
    if (field === 'source') setForm({ ...form, source: cityName, sourceCode: found?.code || '' });
    else setForm({ ...form, destination: cityName, destinationCode: found?.code || '' });
  };

  const toggleAmenity = (a) => {
    const arr = form.amenities || [];
    setForm({ ...form, amenities: arr.includes(a) ? arr.filter(x => x !== a) : [...arr, a] });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), totalSeats: Number(form.totalSeats), availableSeats: Number(form.availableSeats) };
      if (editFlight) {
        await flightAPI.update(editFlight._id, payload);
        toast.success('Flight updated successfully');
      } else {
        await flightAPI.create(payload);
        toast.success('Flight added successfully');
      }
      setShowModal(false);
      fetchFlights();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id, flightNumber) => {
    if (!window.confirm(`Delete flight ${flightNumber}?`)) return;
    try {
      await flightAPI.delete(id);
      toast.success('Flight deleted');
      fetchFlights();
    } catch (err) {
      toast.error('Failed to delete flight');
    }
  };

  const filtered = flights.filter(f =>
    f.flightNumber.toLowerCase().includes(search.toLowerCase()) ||
    f.airline.toLowerCase().includes(search.toLowerCase()) ||
    f.source.toLowerCase().includes(search.toLowerCase()) ||
    f.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div style={{ padding: '0 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>Admin Panel</div>
        </div>
        <Link to="/admin" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-tachometer-alt"></i>Dashboard</div></Link>
        <Link to="/admin/flights" style={{ textDecoration: 'none' }}><div className="nav-item active"><i className="fas fa-plane"></i>Manage Flights</div></Link>
        <Link to="/admin/bookings" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-ticket-alt"></i>All Bookings</div></Link>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '12px', paddingTop: '12px' }}>
          <Link to="/" style={{ textDecoration: 'none' }}><div className="nav-item"><i className="fas fa-home"></i>Back to Site</div></Link>
        </div>
      </div>

      {/* Content */}
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#1e293b', marginBottom: '4px' }}>Manage Flights</h2>
            <p style={{ color: '#64748b', margin: 0 }}>{flights.length} flights in database</p>
          </div>
          <button onClick={openAdd} style={{ background: 'linear-gradient(135deg, #0057b8, #003d82)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <i className="fas fa-plus"></i> Add Flight
          </button>
        </div>

        {/* Search */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <i className="fas fa-search" style={{ color: '#94a3b8' }}></i>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by flight number, airline, or route..."
            style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }} />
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
                    {['Flight', 'Airline', 'Route', 'Timings', 'Price', 'Seats', 'Class', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(f => (
                    <tr key={f._id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                      onMouseLeave={e => e.currentTarget.style.background = ''}>
                      <td style={{ padding: '14px 16px', fontWeight: 700, color: '#0057b8', fontFamily: 'Sora, sans-serif', fontSize: '0.9rem' }}>{f.flightNumber}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{f.airline}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.875rem', color: '#475569' }}>{f.sourceCode} → {f.destinationCode}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#64748b' }}>{f.departureTime} – {f.arrivalTime}</td>
                      <td style={{ padding: '14px 16px', fontWeight: 700, color: '#1e293b' }}>₹{f.price.toLocaleString()}</td>
                      <td style={{ padding: '14px 16px', fontSize: '0.85rem' }}>
                        <span style={{ color: f.availableSeats > 20 ? '#166534' : f.availableSeats > 0 ? '#92400e' : '#991b1b', fontWeight: 600 }}>{f.availableSeats}</span>
                        <span style={{ color: '#94a3b8' }}>/{f.totalSeats}</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                          background: f.class === 'Economy' ? '#dcfce7' : f.class === 'Business' ? '#dbeafe' : '#fef3c7',
                          color: f.class === 'Economy' ? '#166534' : f.class === 'Business' ? '#1e40af' : '#92400e'
                        }}>{f.class}</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button onClick={() => openEdit(f)} style={{ background: '#e8f0fe', color: '#0057b8', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.78rem' }}>
                            <i className="fas fa-edit"></i>
                          </button>
                          <button onClick={() => handleDelete(f._id, f.flightNumber)} style={{ background: '#fee2e2', color: '#991b1b', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.78rem' }}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No flights found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '680px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h4 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: '#1e293b', margin: 0 }}>
                {editFlight ? 'Edit Flight' : 'Add New Flight'}
              </h4>
              <button onClick={() => setShowModal(false)} style={{ background: '#f1f5f9', border: 'none', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', color: '#475569' }}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form onSubmit={handleSave} className="sky-form">
              <div className="row g-3">
                <div className="col-md-4">
                  <label>Flight Number *</label>
                  <input type="text" className="form-control" value={form.flightNumber}
                    onChange={e => setForm({ ...form, flightNumber: e.target.value.toUpperCase() })}
                    placeholder="e.g. AI203" required style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-4">
                  <label>Airline *</label>
                  <select className="form-select" value={form.airline}
                    onChange={e => setForm({ ...form, airline: e.target.value })} required style={{ marginTop: '6px' }}>
                    <option value="">Select Airline</option>
                    {AIRLINES.map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label>Class *</label>
                  <select className="form-select" value={form.class}
                    onChange={e => setForm({ ...form, class: e.target.value })} style={{ marginTop: '6px' }}>
                    <option>Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label>Source City *</label>
                  <select className="form-select" value={form.source}
                    onChange={e => handleCityChange('source', e.target.value)} required style={{ marginTop: '6px' }}>
                    <option value="">Select Source</option>
                    {CITIES.map(c => <option key={c.city} value={c.city}>{c.city} ({c.code})</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label>Destination City *</label>
                  <select className="form-select" value={form.destination}
                    onChange={e => handleCityChange('destination', e.target.value)} required style={{ marginTop: '6px' }}>
                    <option value="">Select Destination</option>
                    {CITIES.map(c => <option key={c.city} value={c.city}>{c.city} ({c.code})</option>)}
                  </select>
                </div>
                <div className="col-md-3">
                  <label>Departure Time *</label>
                  <input type="time" className="form-control" value={form.departureTime}
                    onChange={e => setForm({ ...form, departureTime: e.target.value })} required style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-3">
                  <label>Arrival Time *</label>
                  <input type="time" className="form-control" value={form.arrivalTime}
                    onChange={e => setForm({ ...form, arrivalTime: e.target.value })} required style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-3">
                  <label>Duration *</label>
                  <input type="text" className="form-control" value={form.duration}
                    onChange={e => setForm({ ...form, duration: e.target.value })}
                    placeholder="e.g. 2h 15m" required style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-3">
                  <label>Price (₹) *</label>
                  <input type="number" className="form-control" value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                    placeholder="e.g. 4500" min="0" required style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-6">
                  <label>Total Seats</label>
                  <input type="number" className="form-control" value={form.totalSeats}
                    onChange={e => setForm({ ...form, totalSeats: e.target.value })} style={{ marginTop: '6px' }} />
                </div>
                <div className="col-md-6">
                  <label>Available Seats</label>
                  <input type="number" className="form-control" value={form.availableSeats}
                    onChange={e => setForm({ ...form, availableSeats: e.target.value })} style={{ marginTop: '6px' }} />
                </div>
                <div className="col-12">
                  <label>Airline Logo URL (optional)</label>
                  <input type="url" className="form-control" value={form.airlineLogo}
                    onChange={e => setForm({ ...form, airlineLogo: e.target.value })}
                    placeholder="https://..." style={{ marginTop: '6px' }} />
                </div>
                <div className="col-12">
                  <label>Amenities</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                    {AMENITIES_OPTIONS.map(a => (
                      <div key={a} onClick={() => toggleAmenity(a)} style={{
                        padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
                        background: (form.amenities || []).includes(a) ? '#0057b8' : '#f1f5f9',
                        color: (form.amenities || []).includes(a) ? 'white' : '#475569',
                        border: `1.5px solid ${(form.amenities || []).includes(a) ? '#0057b8' : '#e2e8f0'}`,
                        transition: 'all 0.2s'
                      }}>
                        {(form.amenities || []).includes(a) && <i className="fas fa-check" style={{ marginRight: '4px', fontSize: '0.7rem' }}></i>}
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ background: '#f1f5f9', border: 'none', padding: '12px 24px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, color: '#475569' }}>Cancel</button>
                <button type="submit" disabled={saving} style={{ background: 'linear-gradient(135deg, #0057b8, #003d82)', color: 'white', border: 'none', padding: '12px 28px', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {saving ? <><i className="fas fa-spinner fa-spin"></i> Saving...</> : <><i className="fas fa-save"></i> {editFlight ? 'Update Flight' : 'Add Flight'}</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFlights;
