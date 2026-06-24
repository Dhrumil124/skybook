import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}! ✈️`);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@skybook.com', password: 'admin123' });
    else setForm({ email: 'user@skybook.com', password: 'user123' });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)', display: 'flex', alignItems: 'center', padding: '40px 0' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                width: '64px', height: '64px', background: 'linear-gradient(135deg, #0057b8, #003d82)',
                borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(0,87,184,0.3)'
              }}>
                <i className="fas fa-plane" style={{ color: 'white', fontSize: '1.5rem', transform: 'rotate(-45deg)' }}></i>
              </div>
              <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1e293b' }}>Welcome Back</h1>
              <p style={{ color: '#64748b', marginTop: '6px' }}>Sign in to your SkyBook account</p>
            </div>

            {/* Demo Credentials */}
            <div style={{ background: '#e8f0fe', border: '1px solid #c7d7f8', borderRadius: '12px', padding: '14px 18px', marginBottom: '24px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0057b8', marginBottom: '10px' }}>
                <i className="fas fa-info-circle" style={{ marginRight: '6px' }}></i>Demo Credentials
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={() => fillDemo('user')} style={{
                  flex: 1, background: 'white', border: '1px solid #0057b8', color: '#0057b8',
                  padding: '8px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600
                }}>
                  <i className="fas fa-user" style={{ marginRight: '4px' }}></i>User Demo
                </button>
                <button type="button" onClick={() => fillDemo('admin')} style={{
                  flex: 1, background: 'white', border: '1px solid #ff6b35', color: '#ff6b35',
                  padding: '8px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600
                }}>
                  <i className="fas fa-cog" style={{ marginRight: '4px' }}></i>Admin Demo
                </button>
              </div>
            </div>

            {/* Card */}
            <div style={{
              background: 'white', borderRadius: '20px', padding: '36px',
              boxShadow: '0 8px 40px rgba(0,87,184,0.1)', border: '1px solid #e2e8f0'
            }}>
              <form onSubmit={handleSubmit} className="sky-form">
                <div style={{ marginBottom: '20px' }}>
                  <label>Email Address</label>
                  <div style={{ position: 'relative', marginTop: '6px' }}>
                    <i className="fas fa-envelope" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                    <input type="email" name="email" className="form-control" value={form.email}
                      onChange={handleChange} placeholder="you@example.com" required
                      style={{ paddingLeft: '40px' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label>Password</label>
                  <div style={{ position: 'relative', marginTop: '6px' }}>
                    <i className="fas fa-lock" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                    <input type={showPass ? 'text' : 'password'} name="password" className="form-control"
                      value={form.password} onChange={handleChange} placeholder="Enter password" required
                      style={{ paddingLeft: '40px', paddingRight: '40px' }} />
                    <button type="button" onClick={() => setShowPass(!showPass)} style={{
                      position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer'
                    }}>
                      <i className={`fas fa-eye${showPass ? '-slash' : ''}`}></i>
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%', background: 'linear-gradient(135deg, #0057b8, #003d82)',
                  color: 'white', border: 'none', padding: '14px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}>
                  {loading ? (
                    <><i className="fas fa-spinner fa-spin"></i> Signing In...</>
                  ) : (
                    <><i className="fas fa-sign-in-alt"></i> Sign In</>
                  )}
                </button>
              </form>
            </div>

            <p style={{ textAlign: 'center', marginTop: '24px', color: '#64748b', fontSize: '0.9rem' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#0057b8', fontWeight: 700, textDecoration: 'none' }}>
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
