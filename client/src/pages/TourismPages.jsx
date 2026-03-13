import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import TourismCard from '../components/TourismCard';
import ReviewForm from '../components/ReviewForm';
import EnvironmentStatus from '../components/EnvironmentStatus';
import { useAuth } from '../context/AuthContext';
import { showToast, formatCurrency, formatDate, truncateHash, PLACE_IMAGES } from '../utils/helpers';

export function TourismPlacesPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    state: '',
  });

  const categories = ['', 'Beach', 'Mountain', 'Heritage', 'Wildlife', 'Adventure', 'Cultural', 'Religious'];

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set('q', filters.q);
    if (filters.category) params.set('category', filters.category);
    if (filters.state) params.set('state', filters.state);
    api.get(`/tourism/search?${params}`).then(r => { setPlaces(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [filters]);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🌏 Explore Destinations</h1>
          <p className="page-subtitle">Discover eco-verified tourism places across India</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Filters */}
        <div style={{
          background: 'white', borderRadius: '14px', padding: '20px',
          border: '1px solid var(--border)', marginBottom: '28px',
          display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center',
        }}>
          <input className="form-input" placeholder="🔍 Search destinations..." value={filters.q}
            onChange={e => setFilters({ ...filters, q: e.target.value })}
            style={{ flex: 1, minWidth: '200px' }} />
          <select className="form-input" value={filters.category}
            onChange={e => setFilters({ ...filters, category: e.target.value })}
            style={{ minWidth: '160px' }}>
            {categories.map(c => <option key={c} value={c}>{c || 'All Categories'}</option>)}
          </select>
          <input className="form-input" placeholder="Filter by state..." value={filters.state}
            onChange={e => setFilters({ ...filters, state: e.target.value })}
            style={{ minWidth: '160px' }} />
          {(filters.q || filters.category || filters.state) && (
            <button className="btn btn-outline btn-sm" onClick={() => setFilters({ q: '', category: '', state: '' })}>
              Clear ✕
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}>
            <div className="spinner" />
          </div>
        ) : places.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <p>No destinations found. Try different search terms.</p>
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
              Showing {places.length} destination{places.length !== 1 ? 's' : ''}
            </p>
            <div className="grid-3">
              {places.map(place => <TourismCard key={place._id} place={place} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function PlaceDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [envData, setEnvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({ travel_date: '', guests: 1 });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [tokensUsed, setTokensUsed] = useState(0);

  useEffect(() => {
    Promise.all([
      api.get(`/tourism/${id}`),
      api.get(`/reviews/${id}`),
      api.get(`/environment/${id}`).catch(() => ({ data: null })),
    ]).then(([p, r, e]) => {
      setPlace(p.data); setReviews(r.data); setEnvData(e.data);
    }).finally(() => setLoading(false));
  }, [id]);

  const handleBook = async () => {
    if (!user) return navigate('/login');
    if (!bookingForm.travel_date) return showToast('Please select travel date', 'error');
    setBookingLoading(true);
    try {
      await api.post('/bookings', { 
        place_id: id,
        ...bookingForm,
        tokens_used: tokensUsed
      });
      showToast('Booking submitted! Admin will review soon. 🎉', 'success');
      setShowBooking(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Booking failed', 'error');
    } finally { setBookingLoading(false); }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}><div className="spinner" /></div>;
  if (!place) return <div className="empty-state" style={{ paddingTop: '100px' }}><div className="icon">🏖️</div><p>Place not found</p></div>;

  const img = place.images?.[0] || PLACE_IMAGES[place.category] || PLACE_IMAGES.Cultural;

  return (
    <div className="page-wrapper">
      {/* Hero image */}
      <div style={{ height: '420px', position: 'relative', overflow: 'hidden' }}>
        <img src={img} alt={place.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = PLACE_IMAGES.Cultural} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,31,51,0.9) 0%, rgba(6,31,51,0.3) 60%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: '32px', left: '32px', right: '32px', color: 'white' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <span style={{ background: 'var(--secondary)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{place.category}</span>
            <span style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>
              🌿 {place.environment_status}
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '8px' }}>{place.name}</h1>
          <p style={{ opacity: 0.85 }}>📍 {place.location?.city}, {place.location?.state}</p>
        </div>
        <Link to="/places" style={{
          position: 'absolute', top: '90px', left: '24px',
          background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)',
          color: 'white', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px',
        }}>← Back</Link>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
          {/* Main content */}
          <div>
            <div style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid var(--border)', marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '16px' }}>About This Place</h2>
              <p style={{ lineHeight: 1.8, color: 'var(--text)' }}>{place.description}</p>
              <div style={{ display: 'flex', gap: '24px', marginTop: '20px' }}>
                <div><span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Rating</span>
                  <div style={{ color: '#f59e0b', fontWeight: '700' }}>★ {place.rating || 'New'} ({place.totalReviews} reviews)</div></div>
                <div><span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Price per person</span>
                  <div style={{ fontWeight: '700', color: 'var(--primary)', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>{formatCurrency(place.price)}</div></div>
              </div>
            </div>

            {/* Environment */}
            {envData && <div style={{ marginBottom: '24px' }}><EnvironmentStatus data={envData} /></div>}

            {/* Reviews */}
            <div style={{ marginBottom: '24px' }}>
              {user && !user.role === 'admin' && <div style={{ marginBottom: '20px' }}><ReviewForm placeId={id} onReviewAdded={r => setReviews([r, ...reviews])} /></div>}
              {user && <div style={{ marginBottom: '20px' }}><ReviewForm placeId={id} onReviewAdded={r => setReviews([r, ...reviews])} /></div>}
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '16px' }}>
                Reviews ({reviews.length})
              </h3>
              {reviews.length === 0 ? (
                <div className="empty-state"><div className="icon">💬</div><p>No reviews yet. Be the first!</p></div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {reviews.map(r => (
                    <div key={r._id} style={{ background: 'white', borderRadius: '12px', padding: '16px', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ fontWeight: '600', fontSize: '14px' }}>{r.user_id?.name || 'Anonymous'}</div>
                        <div style={{ color: '#f59e0b' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                      </div>
                      <p style={{ fontSize: '14px', color: 'var(--text)', lineHeight: 1.6, marginBottom: '8px' }}>{r.comment}</p>
                      {r.blockchain_tx_hash && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--secondary)' }}>
                          <span>⛓️</span>
                          <span style={{ fontFamily: 'var(--font-mono)' }}>{truncateHash(r.blockchain_tx_hash)}</span>
                          <span style={{ color: 'var(--text-muted)' }}>Block #{r.block_number}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Booking sidebar */}
          <div>
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid var(--border)', position: 'sticky', top: '90px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '4px' }}>
                {formatCurrency(place.price)}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>per person</p>

              {!showBooking ? (
                <button onClick={() => user ? setShowBooking(true) : navigate('/login')}
                  className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                  📅 Book Now
                </button>
              ) : (
                <div>
                  <div className="form-group">
                    <label className="form-label">Travel Date</label>
                    <input className="form-input" type="date" value={bookingForm.travel_date}
                      onChange={e => setBookingForm({ ...bookingForm, travel_date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Guests</label>
                    <select className="form-input" value={bookingForm.guests}
                      onChange={e => setBookingForm({ ...bookingForm, guests: parseInt(e.target.value) })}>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                 <div style={{ background: '#f0fdf4', borderRadius: '8px', padding: '12px', marginBottom: '16px', fontSize: '14px' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{formatCurrency(place.price)} × {bookingForm.guests}</span>
                      <span style={{ fontWeight: '700' }}>
                        {formatCurrency(place.price * bookingForm.guests)}
                      </span>
                    </div>

                    {/* Token usage */}
                    {user?.token_balance > 0 && (
                      <div style={{ marginTop: '10px' }}>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          Use Tokens (1 token = ₹20)
                        </label>

                        <input
                          type="number"
                          min="0"
                          max={user.token_balance}
                          value={tokensUsed}
                          onChange={(e) => setTokensUsed(Number(e.target.value))}
                          style={{
                            width: '100%',
                            marginTop: '4px',
                            padding: '6px',
                            borderRadius: '6px',
                            border: '1px solid var(--border)'
                          }}
                        />

                        <div style={{ fontSize: '12px', marginTop: '4px', color: 'var(--secondary)' }}>
                          Discount: ₹{tokensUsed * 20}
                        </div>
                      </div>
                    )}

                    <div style={{ color: 'var(--secondary)', fontSize: '12px', marginTop: '6px' }}>
                      🪙 +10 tokens on approval
                    </div>

                  </div>
                  <button onClick={handleBook} disabled={bookingLoading}
                    className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginBottom: '8px' }}>
                    {bookingLoading ? 'Submitting...' : 'Confirm Booking'}
                  </button>
                  <button onClick={() => setShowBooking(false)} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                    Cancel
                  </button>
                </div>
              )}

              <div style={{ marginTop: '20px', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                {['✅ Free cancellation', '🪙 Earn 10 tokens', '⛓️ Blockchain receipt', '🌿 Eco-verified place'].map(f => (
                  <div key={f} style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '4px 0' }}>{f}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
