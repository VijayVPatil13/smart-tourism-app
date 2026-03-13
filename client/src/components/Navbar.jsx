import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10,61,98,0.97)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(26,188,156,0.2)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', height: '68px',
    }}>
      {/* Logo */}
      {/* Logo */}
<Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
  <img src="/android-chrome-512x512.png" alt="EcoVoyage Logo" style={{width: 36, height: 36,borderRadius: '50%',objectFit: 'cover'}}/>
  <span
    style={{
      fontFamily: 'var(--font-display)',
      fontSize: '1.3rem',
      color: 'white',
      fontWeight: '700'
    }}
  >
    EcoVoyage
  </span>
</Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {[
          { path: '/', label: 'Home' },
          { path: '/places', label: 'Explore' },
          { path: '/environment', label: 'Eco Monitor' },
          { path: '/blockchain', label: 'Ledger' },
        ].map(({ path, label }) => (
          <Link key={path} to={path} style={{
            padding: '8px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '500',
            color: isActive(path) ? 'var(--secondary)' : 'rgba(255,255,255,0.8)',
            background: isActive(path) ? 'rgba(26,188,156,0.1)' : 'transparent',
            transition: 'all 0.2s', textDecoration: 'none',
          }}>{label}</Link>
        ))}
        {isAdmin && (
          <Link to="/admin" style={{
            padding: '8px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
            color: isActive('/admin') ? 'var(--accent)' : 'rgba(255,255,255,0.8)',
            background: isActive('/admin') ? 'rgba(243,156,18,0.1)' : 'transparent',
            textDecoration: 'none',
          }}>Admin</Link>
        )}
      </div>

      {/* Auth buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {user ? (
          <>
            {!isAdmin && (
              <Link
                to="/dashboard"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  background: 'rgba(26,188,156,0.12)',
                  color: 'var(--secondary)',
                  fontSize: '13px',
                  fontWeight: '600',
                  textDecoration: 'none'
                }}
              >
                <span style={{ fontSize: '14px' }}>🪙</span>
                <span>{user?.token_balance || 0}</span>
                <span style={{ fontSize: '11px', opacity: 0.8 }}>tokens</span>
              </Link>
            )}
            <Link to={isAdmin ? '/admin' : '/dashboard'} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '6px 14px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.1)', color: 'white',
              fontSize: '14px', fontWeight: '500', textDecoration: 'none',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: isAdmin ? 'var(--accent)' : 'var(--secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '14px', fontWeight: '700', color: 'white',
              }}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span>{user.name?.split(' ')[0]}</span>
            </Link>
            <button onClick={handleLogout} style={{
              padding: '7px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
              background: 'transparent', color: 'rgba(255,255,255,0.7)', fontSize: '13px', cursor: 'pointer',
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              padding: '8px 18px', borderRadius: '8px', fontSize: '14px', fontWeight: '500',
              color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
            }}>Sign in</Link>
            <Link to="/signup" style={{
              padding: '8px 18px', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
              background: 'var(--secondary)', color: 'white', textDecoration: 'none',
            }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}
