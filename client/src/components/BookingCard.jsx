import { formatDate, formatCurrency, getStatusColor, PLACE_IMAGES } from '../utils/helpers';

export default function BookingCard({ booking }) {
  const place = booking.place_id;
  const img = place?.images?.[0] || PLACE_IMAGES[place?.category] || PLACE_IMAGES.Cultural;

  return (
    <div style={{
      background: 'white', borderRadius: '14px', border: '1px solid var(--border)',
      overflow: 'hidden', boxShadow: 'var(--shadow)', display: 'flex', gap: 0,
    }}>
      <img src={img} alt={place?.name} style={{ width: '120px', objectFit: 'cover' }} onError={e => e.target.src = PLACE_IMAGES.Cultural} />
      <div style={{ padding: '16px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', fontSize: '1rem' }}>{place?.name}</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>📍 {place?.location?.city}, {place?.location?.state}</p>
          </div>
          <span className={`badge badge-${getStatusColor(booking.status)}`}>{booking.status}</span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
            fontSize: '13px',
            color: 'var(--text-muted)',
          }}
        >
          <span>🗓️ Travel: {formatDate(booking.travel_date)}</span>

          <span>👥 {booking.guests} guest(s)</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>💰 {formatCurrency(booking.total_amount)}</span>

            {booking.discount_amount > 0 && (
              <span style={{ color: 'var(--accent)', fontWeight: '600' }}>
                💸 Saved {formatCurrency(booking.discount_amount)}
              </span>
            )}
          </div>

          {booking.tokens_used > 0 && (
            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>
              🎟️ Used {booking.tokens_used} tokens
            </span>
          )}

          {booking.tokens_rewarded > 0 && (
            <span style={{ color: 'var(--accent)', fontWeight: '600' }}>
              🪙 +{booking.tokens_rewarded} tokens
            </span>
          )}
        </div>
        {booking.admin_note && (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px', fontStyle: 'italic' }}>
            Note: {booking.admin_note}
          </p>
        )}
      </div>
    </div>
  );
}
