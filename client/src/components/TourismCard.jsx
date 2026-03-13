import { Link } from 'react-router-dom';
import { formatCurrency, PLACE_IMAGES } from '../utils/helpers';

export default function TourismCard({ place }) {
  const img = place.images?.[0] || PLACE_IMAGES[place.category] || PLACE_IMAGES.Cultural;
  const statusColors = { Excellent: '#2563eb', Good: '#059669', Moderate: '#d97706', Poor: '#dc2626' };

  return (
    <Link to={`/places/${place._id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div style={{
        background: 'white', borderRadius: '16px', overflow: 'hidden',
        border: '1px solid var(--border)', transition: 'all 0.3s ease',
        boxShadow: 'var(--shadow)', cursor: 'pointer',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
      >
        {/* Image */}
        <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
          <img src={img} alt={place.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = PLACE_IMAGES.Cultural} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(10,61,98,0.7) 0%, transparent 60%)',
          }} />
          {/* Category badge */}
          <div style={{
            position: 'absolute', top: 12, left: 12,
            background: 'rgba(10,61,98,0.85)', backdropFilter: 'blur(4px)',
            color: 'white', padding: '4px 10px', borderRadius: '20px',
            fontSize: '11px', fontWeight: '600',
          }}>{place.category}</div>
          {/* Env status */}
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: statusColors[place.environment_status] + '22',
            border: `1px solid ${statusColors[place.environment_status]}`,
            color: statusColors[place.environment_status],
            padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
            backdropFilter: 'blur(4px)',
          }}>
            🌿 {place.environment_status}
          </div>
          {/* Rating */}
          {place.rating > 0 && (
            <div style={{
              position: 'absolute', bottom: 12, right: 12,
              background: 'rgba(0,0,0,0.6)', color: '#fbbf24',
              padding: '3px 8px', borderRadius: '6px', fontSize: '13px', fontWeight: '700',
            }}>★ {place.rating}</div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '4px' }}>
            {place.name}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            📍 {place.location?.city}, {place.location?.state}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text)', lineHeight: 1.5, marginBottom: '14px',
            overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {place.description}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--primary)', fontWeight: '700' }}>
                {formatCurrency(place.price)}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}> / person</span>
            </div>
            <div style={{
              padding: '6px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: '600',
              background: 'var(--primary)', color: 'white',
            }}>Book Now →</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
