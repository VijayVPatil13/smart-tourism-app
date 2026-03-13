import { useState, useEffect } from 'react';
import api from '../services/api';
import TransactionTable from '../components/TransactionTable';
import { showToast, formatDate, formatCurrency, getStatusColor, PLACE_IMAGES } from '../utils/helpers';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({});
  const [bookings, setBookings] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddPlace, setShowAddPlace] = useState(false);
  const [placeForm, setPlaceForm] = useState({ name: '', description: '', price: '', category: 'Cultural', environment_status: 'Good', location: { city: '', state: '', country: 'India' }, images: [''] });
  const [actionLoading, setActionLoading] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [s, b, t, p] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/bookings/admin'),
        api.get('/admin/transactions'),
        api.get('/tourism'),
      ]);
      setStats(s.data); setBookings(b.data); setTransactions(t.data); setPlaces(p.data);
    } catch (err) {
      showToast('Failed to load data', 'error');
    } finally { setLoading(false); }
  };

  const handleBookingAction = async (id, action) => {
    const note = action === 'reject' ? prompt('Reason for rejection (optional):') : '';
    setActionLoading(id + action);
    try {
      await api.patch(`/bookings/${id}/approve`, { action, admin_note: note || '' });
      showToast(action === 'approve' ? '✅ Booking approved & tokens rewarded!' : '❌ Booking rejected', action === 'approve' ? 'success' : 'info');
      loadData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Action failed', 'error');
    } finally { setActionLoading(''); }
  };

  const handleAddPlace = async () => {
    if (!placeForm.name || !placeForm.description || !placeForm.price) return showToast('Fill all required fields', 'error');
    try {
      await api.post('/tourism', { ...placeForm, price: parseFloat(placeForm.price), images: placeForm.images.filter(Boolean) });
      showToast('Tourism place added! ✅', 'success');
      setShowAddPlace(false);
      setPlaceForm({ name: '', description: '', price: '', category: 'Cultural', environment_status: 'Good', location: { city: '', state: '', country: 'India' }, images: [''] });
      loadData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add place', 'error');
    }
  };

  const handleDeletePlace = async (id) => {
    if (!confirm('Remove this place?')) return;
    try {
      await api.delete(`/tourism/${id}`);
      showToast('Place removed', 'info');
      loadData();
    } catch (err) { showToast('Failed to delete', 'error'); }
  };

  const addEnvData = async (placeId) => {
    const aqi = prompt('AQI value (0-300):');
    if (!aqi) return;
    try {
      await api.post('/environment', { place_id: placeId, aqi: parseInt(aqi), status: parseInt(aqi) < 50 ? 'Excellent' : parseInt(aqi) < 100 ? 'Good' : 'Moderate', temperature: 28, humidity: 65, co2_level: 400, noise_level: 45, crowd_density: 'Moderate' });
      showToast('Environment data added!', 'success');
    } catch (err) { showToast('Failed', 'error'); }
  };

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', bg: '#dbeafe', color: '#2563eb' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: '📅', bg: '#d1fae5', color: '#059669' },
    { label: 'Pending Bookings', value: stats.pendingBookings, icon: '⏳', bg: '#fef3c7', color: '#d97706' },
    { label: 'Tourism Places', value: stats.totalPlaces, icon: '🏖️', bg: '#ede9fe', color: '#7c3aed' },
    { label: 'Total Reviews', value: stats.totalReviews, icon: '⭐', bg: '#fee2e2', color: '#dc2626' },
    { label: 'Tokens Issued', value: stats.totalTokensIssued, icon: '🪙', bg: '#fef9c3', color: '#ca8a04' },
  ];

  return (
    <div className="page-wrapper">
      <div style={{ background: 'linear-gradient(135deg, #061f33, var(--primary))', padding: '40px 0 20px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ width: 48, height: 48, borderRadius: '12px', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>⚙️</div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'white' }}>Admin Dashboard</h1>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px' }}>Smart Tourism Platform Control Panel</p>
            </div>
          </div>
          <div className="tabs" style={{ background: 'rgba(255,255,255,0.1)' }}>
            {[
              { key: 'overview', label: '📊 Overview' },
              { key: 'bookings', label: `📅 Bookings ${stats.pendingBookings ? `(${stats.pendingBookings} pending)` : ''}` },
              { key: 'places', label: '🏖️ Places' },
              { key: 'transactions', label: '💰 Transactions' },
            ].map(t => (
              <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}
                style={{ color: tab === t.key ? 'var(--primary)' : 'rgba(255,255,255,0.7)' }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}><div className="spinner" /></div>
        ) : tab === 'overview' ? (
          <>
            <div className="grid-3" style={{ marginBottom: '32px' }}>
              {statCards.map(s => (
                <div key={s.label} style={{ background: 'white', borderRadius: '14px', padding: '24px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: s.color, fontFamily: 'var(--font-display)' }}>{s.value ?? '—'}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
                    </div>
                    <div style={{ width: 48, height: 48, borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>{s.icon}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Recent pending bookings */}
            {bookings.filter(b => b.status === 'Pending').length > 0 && (
              <div style={{ background: 'white', borderRadius: '14px', padding: '24px', border: '2px solid #fef3c7' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '16px' }}>⏳ Pending Approvals</h3>
                {bookings.filter(b => b.status === 'Pending').slice(0, 3).map(b => (
                  <div key={b._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>{b.user_id?.name} → {b.place_id?.name}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Travel: {formatDate(b.travel_date)} · {b.guests} guest(s) · {formatCurrency(b.total_amount)}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleBookingAction(b._id, 'approve')} className="btn btn-secondary btn-sm"
                        disabled={!!actionLoading}>✅ Approve</button>
                      <button onClick={() => handleBookingAction(b._id, 'reject')} className="btn btn-danger btn-sm"
                        disabled={!!actionLoading}>❌ Reject</button>
                    </div>
                  </div>
                ))}
                {bookings.filter(b => b.status === 'Pending').length > 3 && (
                  <button onClick={() => setTab('bookings')} style={{ marginTop: '12px', background: 'none', border: 'none', color: 'var(--secondary)', fontWeight: '600', cursor: 'pointer' }}>
                    View all {bookings.filter(b => b.status === 'Pending').length} pending →
                  </button>
                )}
              </div>
            )}
          </>
        ) : tab === 'bookings' ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>All Bookings</h2>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
                  <span key={status} className={`badge badge-${getStatusColor(status)}`} style={{ cursor: 'default', fontSize: '12px' }}>
                    {status}: {status === 'All' ? bookings.length : bookings.filter(b => b.status === status).length}
                  </span>
                ))}
              </div>
            </div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Booking ID</th><th>User</th><th>Place</th><th>Travel Date</th><th>Guests</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b._id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>#{b._id.slice(-8)}</td>
                      <td>
                        <div style={{ fontWeight: '600', fontSize: '13px' }}>{b.user_id?.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{b.user_id?.email}</div>
                      </td>
                      <td style={{ fontSize: '13px' }}>{b.place_id?.name}</td>
                      <td style={{ fontSize: '13px' }}>{formatDate(b.travel_date)}</td>
                      <td style={{ textAlign: 'center' }}>{b.guests}</td>
                      <td style={{ fontWeight: '600' }}>{formatCurrency(b.total_amount)}</td>
                      <td><span className={`badge badge-${getStatusColor(b.status)}`}>{b.status}</span></td>
                      <td>
                        {b.status === 'Pending' ? (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button onClick={() => handleBookingAction(b._id, 'approve')} className="btn btn-secondary btn-sm"
                              disabled={actionLoading === b._id + 'approve'}>✅</button>
                            <button onClick={() => handleBookingAction(b._id, 'reject')} className="btn btn-danger btn-sm"
                              disabled={actionLoading === b._id + 'reject'}>❌</button>
                          </div>
                        ) : (
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {b.tokens_rewarded > 0 ? `🪙 +${b.tokens_rewarded}` : 'Processed'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : tab === 'places' ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Tourism Places ({places.length})</h2>
              <button className="btn btn-primary" onClick={() => setShowAddPlace(true)}>+ Add Place</button>
            </div>

            {showAddPlace && (
              <div style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '2px solid var(--secondary)', marginBottom: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '20px' }}>Add New Tourism Place</h3>
                <div className="grid-2">
                  <div className="form-group"><label className="form-label">Place Name *</label>
                    <input className="form-input" value={placeForm.name} onChange={e => setPlaceForm({ ...placeForm, name: e.target.value })} placeholder="e.g. Goa Beach" /></div>
                  <div className="form-group"><label className="form-label">Price per person (₹) *</label>
                    <input className="form-input" type="number" value={placeForm.price} onChange={e => setPlaceForm({ ...placeForm, price: e.target.value })} placeholder="2500" /></div>
                  <div className="form-group"><label className="form-label">City *</label>
                    <input className="form-input" value={placeForm.location.city} onChange={e => setPlaceForm({ ...placeForm, location: { ...placeForm.location, city: e.target.value } })} /></div>
                  <div className="form-group"><label className="form-label">State *</label>
                    <input className="form-input" value={placeForm.location.state} onChange={e => setPlaceForm({ ...placeForm, location: { ...placeForm.location, state: e.target.value } })} /></div>
                  <div className="form-group"><label className="form-label">Category</label>
                    <select className="form-input" value={placeForm.category} onChange={e => setPlaceForm({ ...placeForm, category: e.target.value })}>
                      {['Beach', 'Mountain', 'Heritage', 'Wildlife', 'Adventure', 'Cultural', 'Religious'].map(c => <option key={c}>{c}</option>)}
                    </select></div>
                  <div className="form-group"><label className="form-label">Eco Status</label>
                    <select className="form-input" value={placeForm.environment_status} onChange={e => setPlaceForm({ ...placeForm, environment_status: e.target.value })}>
                      {['Excellent', 'Good', 'Moderate', 'Poor'].map(s => <option key={s}>{s}</option>)}
                    </select></div>
                </div>
                <div className="form-group"><label className="form-label">Description *</label>
                  <textarea className="form-input" style={{ minHeight: '80px', resize: 'vertical' }} value={placeForm.description} onChange={e => setPlaceForm({ ...placeForm, description: e.target.value })} placeholder="Describe this tourism place..." /></div>
                <div className="form-group"><label className="form-label">Image URL</label>
                  <input className="form-input" value={placeForm.images[0]} onChange={e => setPlaceForm({ ...placeForm, images: [e.target.value] })} placeholder="https://example.com/image.jpg" /></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn btn-primary" onClick={handleAddPlace}>Save Place</button>
                  <button className="btn btn-outline" onClick={() => setShowAddPlace(false)}>Cancel</button>
                </div>
              </div>
            )}

            <div className="grid-3">
              {places.map(p => (
                <div key={p._id} style={{ background: 'white', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                  <img src={p.images?.[0] || PLACE_IMAGES[p.category] || PLACE_IMAGES.Cultural} alt={p.name}
                    style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                    onError={e => e.target.src = PLACE_IMAGES.Cultural} />
                  <div style={{ padding: '14px' }}>
                    <div style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '4px' }}>{p.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>📍 {p.location?.city} · {formatCurrency(p.price)}/person · ★ {p.rating || 'New'}</div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-sm" style={{ background: '#ede9fe', color: '#7c3aed', border: 'none' }} onClick={() => addEnvData(p._id)}>🌿 Eco Data</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeletePlace(p._id)}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '20px' }}>Transaction Ledger</h2>
            <TransactionTable transactions={transactions} />
          </>
        )}
      </div>
    </div>
  );
}
