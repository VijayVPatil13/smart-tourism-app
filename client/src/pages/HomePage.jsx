import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import TourismCard from '../components/TourismCard';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/tourism').then(r => setFeatured(r.data.slice(0, 6))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/places?q=${encodeURIComponent(search)}`);
  };

  const stats = [
    { icon: '🏖️', value: '500+', label: 'Tourism Places' },
    { icon: '⛓️', value: '10K+', label: 'Blockchain Reviews' },
    { icon: '🌿', value: '98%', label: 'Eco-Verified' },
    { icon: '🪙', value: '50K+', label: 'Tokens Rewarded' },
  ];

  const categories = [
    { name: 'Beach', icon: '🏖️', color: '#0ea5e9' },
    { name: 'Mountain', icon: '⛰️', color: '#6366f1' },
    { name: 'Heritage', icon: '🏛️', color: '#f59e0b' },
    { name: 'Wildlife', icon: '🦁', color: '#10b981' },
    { name: 'Adventure', icon: '🧗', color: '#ef4444' },
    { name: 'Religious', icon: '🕌', color: '#8b5cf6' },
  ];

  return (
    <div className="page-wrapper" style={{ paddingTop: '68px' }}>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #061f33 0%, #0A3D62 50%, #0d5286 100%)',
        padding: '100px 24px 80px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        {[200, 350, 500].map((size, i) => (
          <div key={i} style={{
            position: 'absolute', right: -size / 3, top: '50%', transform: 'translateY(-50%)',
            width: size, height: size, borderRadius: '50%',
            border: `1px solid rgba(26,188,156,${0.06 + i * 0.04})`,
          }} />
        ))}
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(26,188,156,0.15)', border: '1px solid rgba(26,188,156,0.3)',
            padding: '6px 16px', borderRadius: '20px', marginBottom: '24px',
            color: 'var(--secondary)', fontSize: '13px', fontWeight: '600',
          }}>
            ⛓️ Blockchain-Verified Reviews &nbsp;·&nbsp; 🌿 Eco-Monitored Destinations
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'white', lineHeight: 1.15, marginBottom: '20px',
          }}>
            Discover India's Most<br />
            <span style={{ color: 'var(--secondary)' }}>Sustainable Destinations</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 40px' }}>
            Explore verified eco-friendly tourism places, earn reward tokens, and contribute to transparent, blockchain-backed reviews.
          </p>
          {/* Search bar */}
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', maxWidth: '580px', margin: '0 auto' }}>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by city, place name, or state..."
              style={{
                flex: 1, padding: '14px 20px', borderRadius: '12px', border: 'none',
                fontSize: '15px', outline: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
            />
            <button type="submit" style={{
              padding: '14px 28px', borderRadius: '12px', border: 'none',
              background: 'var(--secondary)', color: 'white', fontSize: '15px',
              fontWeight: '700', cursor: 'pointer', whiteSpace: 'nowrap',
            }}>🔍 Explore</button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--primary)', padding: '30px 24px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap' }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: '700', color: 'var(--secondary)' }}>{s.value}</div>
              <div style={{ fontSize: '13px', opacity: 0.75 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--primary)', textAlign: 'center', marginBottom: '8px' }}>
            Explore by Category
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px' }}>
            Find your perfect type of destination
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {categories.map(c => (
              <Link key={c.name} to={`/places?category=${c.name}`} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px 24px', borderRadius: '12px', textDecoration: 'none',
                background: 'white', border: `2px solid ${c.color}20`,
                boxShadow: 'var(--shadow)', transition: 'all 0.2s',
                color: c.color, fontWeight: '600', fontSize: '15px',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = c.color; e.currentTarget.style.color = 'white'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = c.color; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <span style={{ fontSize: '22px' }}>{c.icon}</span> {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured places */}
      <section style={{ padding: '60px 24px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '32px' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--primary)' }}>Featured Destinations</h2>
              <p style={{ color: 'var(--text-muted)' }}>Eco-verified, blockchain-reviewed places</p>
            </div>
            <Link to="/places" style={{
              padding: '8px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
              border: '2px solid var(--primary)', color: 'var(--primary)', textDecoration: 'none',
            }}>View All →</Link>
          </div>
          {featured.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🌏</div>
              <p>No places listed yet. Admin can add tourism places.</p>
            </div>
          ) : (
            <div className="grid-3">
              {featured.map(place => <TourismCard key={place._id} place={place} />)}
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '60px 24px', background: 'linear-gradient(135deg, #0A3D62, #0d5286)', color: 'white' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', textAlign: 'center', marginBottom: '8px' }}>How EcoVoyage Works</h2>
          <p style={{ textAlign: 'center', opacity: 0.75, marginBottom: '48px' }}>Simple, transparent, rewarding</p>
          <div className="grid-4">
            {[
              { icon: '🔍', step: '01', title: 'Discover', desc: 'Browse eco-monitored tourism places with real-time environmental data' },
              { icon: '📅', step: '02', title: 'Book', desc: 'Book your destination. Admin reviews and approves your booking.' },
              { icon: '🪙', step: '03', title: 'Earn Tokens', desc: 'Get 10 reward tokens per approved booking for sustainable travel' },
              { icon: '⛓️', step: '04', title: 'Leave Review', desc: 'Submit blockchain-verified reviews that can never be tampered with' },
            ].map(item => (
              <div key={item.step} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '16px', margin: '0 auto 16px',
                  background: 'rgba(26,188,156,0.15)', border: '1px solid rgba(26,188,156,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px',
                }}>{item.icon}</div>
                <div style={{ color: 'var(--secondary)', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '8px' }}>Step {item.step}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', opacity: 0.75, lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#061f33', color: 'rgba(255,255,255,0.6)', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'white', marginBottom: '8px' }}>🌿 EcoVoyage</div>
        <p style={{ fontSize: '14px' }}>Smart Sustainable Tourism Platform — Blockchain-Powered · Eco-Monitored · Token-Rewarded</p>
        <p style={{ fontSize: '12px', marginTop: '16px', opacity: 0.5 }}>© 2026 EcoVoyage. All rights reserved.</p>
      </footer>
    </div>
  );
}
