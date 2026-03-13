import { useState } from 'react';
import api from '../services/api';
import { showToast } from '../utils/helpers';

export default function ReviewForm({ placeId, onReviewAdded }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return showToast('Please write a comment', 'error');
    setLoading(true);
    try {
      const { data } = await api.post('/reviews', { place_id: placeId, rating, comment });
      showToast('Review submitted to blockchain! ✅', 'success');
      setComment(''); setRating(5);
      if (onReviewAdded) onReviewAdded(data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit review', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ background: 'white', borderRadius: '14px', padding: '20px', border: '1px solid var(--border)' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: '16px' }}>
        Write a Review
      </h3>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <span key={star}
            onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)}
            onClick={() => setRating(star)}
            style={{ fontSize: '28px', cursor: 'pointer', transition: 'transform 0.1s',
              color: star <= (hover || rating) ? '#f59e0b' : '#d1d5db',
              transform: star <= (hover || rating) ? 'scale(1.1)' : 'scale(1)',
            }}>★</span>
        ))}
        <span style={{ fontSize: '14px', color: 'var(--text-muted)', alignSelf: 'center', marginLeft: '8px' }}>
          {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
        </span>
      </div>
      <textarea
        value={comment} onChange={e => setComment(e.target.value)}
        placeholder="Share your experience at this place..."
        style={{
          width: '100%', minHeight: '100px', padding: '12px', border: '1.5px solid var(--border)',
          borderRadius: '8px', fontSize: '14px', fontFamily: 'var(--font-body)', resize: 'vertical', outline: 'none',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--secondary)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
        <button onClick={handleSubmit} disabled={loading} style={{
          padding: '10px 24px', borderRadius: '8px', border: 'none',
          background: loading ? 'var(--border)' : 'var(--primary)', color: 'white',
          fontSize: '14px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
        }}>
          {loading ? '⛓️ Submitting to Blockchain...' : '⛓️ Submit Review'}
        </button>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          🔒 Tamper-proof via blockchain
        </span>
      </div>
    </div>
  );
}
