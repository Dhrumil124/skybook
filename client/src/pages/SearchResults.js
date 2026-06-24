import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FlightCard from '../components/Flight/FlightCard';
import SearchForm from '../components/Flight/SearchForm';
import { flightAPI } from '../utils/api';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState('price');
  const [filterAirline, setFilterAirline] = useState('');
  const [filterClass, setFilterClass] = useState('');

  const source = searchParams.get('source') || '';
  const destination = searchParams.get('destination') || '';
  const date = searchParams.get('date') || '';

  useEffect(() => {
    fetchFlights();
  }, [source, destination]);

  const fetchFlights = async () => {
    setLoading(true);
    try {
      const res = await flightAPI.search({ source, destination });
      setFlights(res.data.flights);
    } catch (err) {
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const airlines = [...new Set(flights.map(f => f.airline))];
  const classes = [...new Set(flights.map(f => f.class))];

  let displayed = [...flights];
  if (filterAirline) displayed = displayed.filter(f => f.airline === filterAirline);
  if (filterClass) displayed = displayed.filter(f => f.class === filterClass);
  if (sortBy === 'price') displayed.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price_desc') displayed.sort((a, b) => b.price - a.price);
  else if (sortBy === 'duration') displayed.sort((a, b) => a.duration.localeCompare(b.duration));
  else if (sortBy === 'departure') displayed.sort((a, b) => a.departureTime.localeCompare(b.departureTime));

  return (
    <div>
      {/* Search Bar strip */}
      <div style={{ background: 'linear-gradient(135deg, #003d82, #0057b8)', padding: '24px 0' }}>
        <div className="container">
          <SearchForm compact initialValues={{ source, destination, date }} />
        </div>
      </div>

      <div className="container" style={{ padding: '32px 12px' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '1.4rem', color: '#1e293b', marginBottom: '4px' }}>
            {source && destination ? `${source} → ${destination}` : 'All Available Flights'}
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            {date && `${new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • `}
            {loading ? 'Searching...' : `${displayed.length} flight${displayed.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        <div className="row g-4">
          {/* Filters */}
          <div className="col-md-3">
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', position: 'sticky', top: '90px' }}>
              <h6 style={{ fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' }}>
                <i className="fas fa-sliders-h" style={{ color: '#0057b8' }}></i> Filters
              </h6>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px', display: 'block' }}>Sort By</label>
                {[['price', 'Price: Low to High'], ['price_desc', 'Price: High to Low'], ['departure', 'Departure Time'], ['duration', 'Duration']].map(([val, label]) => (
                  <div key={val} onClick={() => setSortBy(val)} style={{
                    padding: '10px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem',
                    background: sortBy === val ? '#e8f0fe' : 'transparent',
                    color: sortBy === val ? '#0057b8' : '#475569',
                    fontWeight: sortBy === val ? 600 : 400,
                    marginBottom: '4px', transition: 'all 0.2s'
                  }}>
                    {sortBy === val && <i className="fas fa-check" style={{ marginRight: '6px', fontSize: '0.75rem' }}></i>}
                    {label}
                  </div>
                ))}
              </div>

              {airlines.length > 0 && (
                <div style={{ marginBottom: '20px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px', display: 'block' }}>Airline</label>
                  <div onClick={() => setFilterAirline('')} style={{ padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', background: !filterAirline ? '#e8f0fe' : 'transparent', color: !filterAirline ? '#0057b8' : '#475569', fontWeight: !filterAirline ? 600 : 400, marginBottom: '4px' }}>All Airlines</div>
                  {airlines.map(a => (
                    <div key={a} onClick={() => setFilterAirline(a)} style={{ padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', background: filterAirline === a ? '#e8f0fe' : 'transparent', color: filterAirline === a ? '#0057b8' : '#475569', fontWeight: filterAirline === a ? 600 : 400, marginBottom: '4px' }}>
                      {filterAirline === a && <i className="fas fa-check" style={{ marginRight: '6px', fontSize: '0.75rem' }}></i>}{a}
                    </div>
                  ))}
                </div>
              )}

              {classes.length > 0 && (
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px', display: 'block' }}>Class</label>
                  <div onClick={() => setFilterClass('')} style={{ padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', background: !filterClass ? '#e8f0fe' : 'transparent', color: !filterClass ? '#0057b8' : '#475569', fontWeight: !filterClass ? 600 : 400, marginBottom: '4px' }}>All Classes</div>
                  {classes.map(c => (
                    <div key={c} onClick={() => setFilterClass(c)} style={{ padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', background: filterClass === c ? '#e8f0fe' : 'transparent', color: filterClass === c ? '#0057b8' : '#475569', fontWeight: filterClass === c ? 600 : 400, marginBottom: '4px' }}>
                      {filterClass === c && <i className="fas fa-check" style={{ marginRight: '6px', fontSize: '0.75rem' }}></i>}{c}
                    </div>
                  ))}
                </div>
              )}

              {(filterAirline || filterClass) && (
                <button onClick={() => { setFilterAirline(''); setFilterClass(''); }} style={{ width: '100%', background: '#fee2e2', border: 'none', color: '#991b1b', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', marginTop: '16px' }}>
                  <i className="fas fa-times" style={{ marginRight: '6px' }}></i>Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="col-md-9">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <div style={{ fontSize: '3rem', color: '#0057b8', animation: 'fly 1.2s ease-in-out infinite', marginBottom: '16px' }}>
                  <i className="fas fa-plane"></i>
                </div>
                <p style={{ color: '#64748b' }}>Searching for the best flights...</p>
              </div>
            ) : displayed.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-plane-slash"></i>
                <h4 style={{ color: '#334155', fontWeight: 700, marginBottom: '8px' }}>No flights found</h4>
                <p>Try adjusting your search criteria or filters</p>
                <button onClick={() => { setFilterAirline(''); setFilterClass(''); }} style={{ background: '#0057b8', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, marginTop: '16px' }}>
                  Clear Filters
                </button>
              </div>
            ) : (
              displayed.map((flight, i) => (
                <div key={flight._id} style={{ animationDelay: `${i * 0.08}s` }} className="fade-in-up">
                  <FlightCard flight={flight} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
