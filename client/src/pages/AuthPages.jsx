import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../utils/helpers';

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = isAdmin ? '/auth/admin-login' : '/auth/login';
      const { data } = await api.post(endpoint, form);
      login(data, data.token);
      showToast(`Welcome back, ${data.name}! 👋`, 'success');
      const dest = data.role === 'admin' ? '/admin' : '/dashboard';
      // Use setTimeout to let React flush the auth state update before navigating
      setTimeout(() => navigate(dest, { replace: true }), 0);
    } catch (err) {
      showToast(err.response?.data?.message || 'Login failed', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#f8fafc' }}>
      {/* Left panel */}
      <div style={{
        flex: 1, background: 'linear-gradient(135deg, #061f33, #0A3D62)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '60px', color: 'white',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '20px' }}>
          🌿 EcoVoyage
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '16px', lineHeight: 1.3 }}>
          Your Journey to<br /><span style={{ color: 'var(--secondary)' }}>Sustainable Travel</span>
        </h2>
        <p style={{ opacity: 0.75, fontSize: '15px', maxWidth: '360px', lineHeight: 1.7 }}>
          Book eco-verified destinations, earn reward tokens, and submit blockchain-backed reviews that matter.
        </p>
        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {['⛓️ Blockchain-verified reviews', '🌿 Real-time eco monitoring', '🪙 Token reward system'].map(f => (
            <div key={f} style={{ fontSize: '14px', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '8px' }}>{f}</div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: '10px', padding: '4px', marginBottom: '32px' }}>
            <button onClick={() => setIsAdmin(false)} style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: '600',
              background: !isAdmin ? 'white' : 'transparent',
              color: !isAdmin ? 'var(--primary)' : 'var(--text-muted)',
              boxShadow: !isAdmin ? 'var(--shadow)' : 'none', cursor: 'pointer', transition: 'all 0.2s',
            }}>User Login</button>
            <button onClick={() => setIsAdmin(true)} style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: '600',
              background: isAdmin ? 'white' : 'transparent',
              color: isAdmin ? 'var(--accent)' : 'var(--text-muted)',
              boxShadow: isAdmin ? 'var(--shadow)' : 'none', cursor: 'pointer', transition: 'all 0.2s',
            }}>Admin Login</button>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '8px' }}>
            {isAdmin ? '🔐 Admin Access' : 'Welcome Back'}
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '14px' }}>
            {isAdmin ? 'Restricted to authorized administrators only' : 'Sign in to your account to continue'}
          </p>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder={isAdmin ? 'admin@tourism.com' : 'your@email.com'} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleSubmit(e)} />
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', padding: '13px', borderRadius: '10px', border: 'none',
            background: isAdmin ? 'var(--accent)' : 'var(--primary)', color: 'white',
            fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px', opacity: loading ? 0.7 : 1, transition: 'all 0.2s',
          }}>
            {loading ? 'Signing in...' : `Sign In ${isAdmin ? 'as Admin' : ''}`}
          </button>

          {!isAdmin && (
            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: 'var(--text-muted)' }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: 'var(--secondary)', fontWeight: '600' }}>Sign up free</Link>
            </p>
          )}
          
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return showToast('All fields required', 'error');
    if (form.password.length < 6) return showToast('Password must be at least 6 characters', 'error');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', form);
      login(data, data.token);
      showToast(`Welcome to EcoVoyage, ${data.name}! 🌿`, 'success');
      setTimeout(() => navigate('/dashboard', { replace: true }), 0);
    } catch (err) {
      showToast(err.response?.data?.message || 'Signup failed', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '24px' }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--primary)', textDecoration: 'none' }}>🌿 EcoVoyage</Link>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--primary)', marginTop: '12px' }}>Create Your Account</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Start your sustainable journey today</p>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 9876543210" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input className="form-input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" />
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{
            width: '100%', padding: '13px', borderRadius: '10px', border: 'none',
            background: 'var(--secondary)', color: 'white', fontSize: '15px',
            fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px', opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Creating account...' : 'Create Account 🌿'}
          </button>

          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
