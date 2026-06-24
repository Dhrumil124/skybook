import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata',
  'Hyderabad', 'Goa', 'Pune', 'Ahmedabad', 'Jaipur'
];

const SearchForm = ({ compact = false, initialValues = {} }) => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    source: initialValues.source || '',
    destination: initialValues.destination || '',
    date: initialValues.date || today,
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSwap = () => setForm({ ...form, source: form.destination, destination: form.source });

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.source) params.set('source', form.source);
    if (form.destination) params.set('destination', form.destination);
    if (form.date) params.set('date', form.date);
    navigate(`/search?${params.toString()}`);
  };

  const labelStyle = {
    fontWeight: 700,
    fontSize: '0.78rem',
    color: '#1e293b',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '6px',
    display: 'block',
  };

  const fieldStyle = {
    width: '100%',
    padding: '12px 14px',
    border: '1.5px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '0.95rem',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    background: '#ffffff',
    color: '#1e293b',
    outline: 'none',
    appearance: 'none',
    WebkitAppearance: 'none',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
    display: 'block',
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-3 align-items-end">

        {/* FROM */}
        <div className="col-md-3 col-12">
          <label style={labelStyle}>
            <i className="fas fa-plane-departure" style={{ marginRight: '6px', color: '#0057b8' }}></i>
            From
          </label>
          <select name="source" value={form.source} onChange={handleChange} style={fieldStyle} required>
            <option value="" disabled>— Select City —</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* SWAP */}
        <div className="col-md-1 col-12" style={{ textAlign: 'center' }}>
          <button type="button" onClick={handleSwap} title="Swap cities" style={{
            background: '#e8f0fe',
            border: '1.5px solid #c7d7f8',
            borderRadius: '50%',
            width: '42px', height: '42px',
            cursor: 'pointer',
            color: '#0057b8',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto',
            fontSize: '0.9rem',
            transition: 'all 0.2s',
          }}>
            <i className="fas fa-exchange-alt"></i>
          </button>
        </div>

        {/* TO */}
        <div className="col-md-3 col-12">
          <label style={labelStyle}>
            <i className="fas fa-plane-arrival" style={{ marginRight: '6px', color: '#0057b8' }}></i>
            To
          </label>
          <select name="destination" value={form.destination} onChange={handleChange} style={fieldStyle} required>
            <option value="" disabled>— Select City —</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* DATE */}
        <div className="col-md-3 col-12">
          <label style={labelStyle}>
            <i className="fas fa-calendar-alt" style={{ marginRight: '6px', color: '#0057b8' }}></i>
            Travel Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={today}
            required
            style={{ ...fieldStyle, colorScheme: 'light' }}
          />
        </div>

        {/* SEARCH BUTTON */}
        <div className="col-md-2 col-12">
          <button type="submit" style={{
            background: 'linear-gradient(135deg, #ff6b35, #e55a27)',
            color: 'white',
            border: 'none',
            width: '100%',
            padding: '13px',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            boxShadow: '0 4px 14px rgba(255,107,53,0.4)',
            transition: 'all 0.2s',
          }}>
            <i className="fas fa-search"></i>
            Search Flights
          </button>
        </div>

      </div>
    </form>
  );
};

export default SearchForm;
