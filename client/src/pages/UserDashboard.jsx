import { useState, useEffect } from 'react';
import api from '../services/api';
import BookingCard from '../components/BookingCard';
import TransactionTable from '../components/TransactionTable';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard() {
  const { user, updateUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(user?.token_balance || 0);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('bookings');

  useEffect(() => {
    Promise.all([
      api.get('/bookings/user'),
      api.get('/tokens/history'),
      api.get('/tokens/balance'),
    ]).then(([b, t, bal]) => {
      setBookings(b.data);
      setTransactions(t.data);
      setBalance(bal.data.balance);
      updateUser({ token_balance: bal.data.balance });
    }).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: '📅', color: 'var(--primary)' },
    { label: 'Approved', value: bookings.filter(b => b.status === 'Approved').length, icon: '✅', color: '#059669' },
    { label: 'Pending', value: bookings.filter(b => b.status === 'Pending').length, icon: '⏳', color: '#d97706' },
    { label: 'Token Balance', value: `🪙 ${balance}`, icon: '', color: 'var(--accent)' },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Dashboard</h1>
          <p className="page-subtitle">Welcome back, {user?.name} 👋</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: '32px' }}>
          {stats.map(s => (
            <div key={s.label} style={{
              background: 'white', borderRadius: '14px', padding: '20px',
              border: '1px solid var(--border)', boxShadow: 'var(--shadow)',
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', color: s.color, fontFamily: 'var(--font-display)' }}>
                {s.icon} {s.value}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Token rewards banner */}
        {balance > 0 && (
          <div style={{
            background: 'linear-gradient(135deg, var(--accent), #e67e22)',
            borderRadius: '14px', padding: '20px 28px', marginBottom: '28px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'white',
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>🪙 You have {balance} reward tokens!</div>
              <div style={{ opacity: 0.85, fontSize: '14px' }}>Earn more by booking and getting approved. Tokens unlock discounts & premium features.</div>
            </div>
            <div style={{ fontSize: '3rem' }}>🎉</div>
          </div>
        )}

        {/* Tabs */}
        <div className="tabs">
          <button className={`tab ${tab === 'bookings' ? 'active' : ''}`} onClick={() => setTab('bookings')}>📅 My Bookings ({bookings.length})</button>
          <button className={`tab ${tab === 'transactions' ? 'active' : ''}`} onClick={() => setTab('transactions')}>🪙 Token History</button>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><div className="spinner" /></div>
        ) : tab === 'bookings' ? (
          bookings.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📅</div>
              <p>No bookings yet. <a href="/places" style={{ color: 'var(--secondary)' }}>Explore destinations →</a></p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bookings.map(b => <BookingCard key={b._id} booking={b} />)}
            </div>
          )
        ) : (
          <TransactionTable transactions={transactions} />
        )}
      </div>
    </div>
  );
}
