import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      toast.success('Account created! Welcome to SkyBook ✈️');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', icon: 'fa-user', placeholder: 'Your full name' },
    { name: 'email', label: 'Email Address', type: 'email', icon: 'fa-envelope', placeholder: 'you@example.com' },
    { name: 'phone', label: 'Phone Number', type: 'tel', icon: 'fa-phone', placeholder: '10-digit mobile number' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)', display: 'flex', alignItems: 'center', padding: '40px 0' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                width: '64px', height: '64px', background: 'linear-gradient(135deg, #ff6b35, #e55a27)',
                borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(255,107,53,0.3)'
              }}>
                <i className="fas fa-user-plus" style={{ color: 'white', fontSize: '1.5rem' }}></i>
              </div>
              <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1e293b' }}>Create Account</h1>
              <p style={{ color: '#64748b', marginTop: '6px' }}>Join thousands of smart travellers</p>
            </div>

            <div style={{ background: 'white', borderRadius: '20px', padding: '36px', boxShadow: '0 8px 40px rgba(0,87,184,0.1)', border: '1px solid #e2e8f0' }}>
              <form onSubmit={handleSubmit} className="sky-form">
                <div className="row g-3">
                  {fields.map(f => (
                    <div key={f.name} className="col-12">
                      <label>{f.label}</label>
                      <div style={{ position: 'relative', marginTop: '6px' }}>
                        <i className={`fas ${f.icon}`} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                        <input type={f.type} name={f.name} className="form-control"
                          value={form[f.name]} onChange={handleChange}
                          placeholder={f.placeholder} required={f.name !== 'phone'}
                          style={{ paddingLeft: '40px' }} />
                      </div>
                    </div>
                  ))}
                  <div className="col-md-6">
                    <label>Password</label>
                    <div style={{ position: 'relative', marginTop: '6px' }}>
                      <i className="fas fa-lock" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                      <input type={showPass ? 'text' : 'password'} name="password" className="form-control"
                        value={form.password} onChange={handleChange}
                        placeholder="Min 6 characters" required style={{ paddingLeft: '40px', paddingRight: '40px' }} />
                      <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                        <i className={`fas fa-eye${showPass ? '-slash' : ''}`}></i>
                      </button>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label>Confirm Password</label>
                    <div style={{ position: 'relative', marginTop: '6px' }}>
                      <i className="fas fa-lock" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                      <input type="password" name="confirm" className="form-control"
                        value={form.confirm} onChange={handleChange}
                        placeholder="Repeat password" required style={{ paddingLeft: '40px' }} />
                    </div>
                    {form.confirm && form.password !== form.confirm && (
                      <div style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '4px' }}>
                        <i className="fas fa-exclamation-circle" style={{ marginRight: '4px' }}></i>Passwords don't match
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 16px', margin: '20px 0', fontSize: '0.8rem', color: '#64748b', display: 'flex', gap: '8px' }}>
                  <i className="fas fa-shield-alt" style={{ color: '#22c55e', marginTop: '2px' }}></i>
                  Your data is secured with bcrypt encryption. We never store plain text passwords.
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%', background: 'linear-gradient(135deg, #ff6b35, #e55a27)',
                  color: 'white', border: 'none', padding: '14px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}>
                  {loading ? <><i className="fas fa-spinner fa-spin"></i> Creating Account...</> : <><i className="fas fa-user-plus"></i> Create Account</>}
                </button>
              </form>
            </div>

            <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b', fontSize: '0.9rem' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#0057b8', fontWeight: 700, textDecoration: 'none' }}>Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
