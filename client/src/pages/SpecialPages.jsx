import { useState, useEffect } from 'react';
import api from '../services/api';
import EnvironmentStatus from '../components/EnvironmentStatus';
import { formatDate, truncateHash } from '../utils/helpers';

export function BlockchainLedger() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reviews/blockchain').then(r => setReviews(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ background: 'linear-gradient(135deg, #061f33, #0A3D62)', padding: '60px 24px 40px', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(26,188,156,0.2)', border: '1px solid rgba(26,188,156,0.4)', padding: '6px 16px', borderRadius: '20px', marginBottom: '20px', fontSize: '13px', color: 'var(--secondary)', fontWeight: '600' }}>
            ⛓️ Immutable · Tamper-Proof · Decentralized
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '8px' }}>Blockchain Review Ledger</h1>
          <p style={{ opacity: 0.75, fontSize: '15px' }}>Every review is cryptographically hashed and permanently recorded. No edits, no deletions, no fraud.</p>
        </div>
      </div>

      {/* Chain visualization */}
      <div style={{ background: '#0f172a', padding: '20px 0', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '0', alignItems: 'center', padding: '0 24px', minWidth: 'max-content' }}>
          {reviews.slice(0, 6).map((r, i) => (
            <div key={r._id} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                background: '#1e293b', border: '1px solid rgba(26,188,156,0.3)',
                borderRadius: '10px', padding: '12px 16px', minWidth: '180px',
              }}>
                <div style={{ fontSize: '10px', color: 'var(--secondary)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>BLOCK #{r.block_number}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-mono)' }}>{truncateHash(r.blockchain_tx_hash)}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{'★'.repeat(r.rating)} · {r.place_id?.name?.slice(0, 18)}</div>
              </div>
              {i < 5 && <div style={{ color: 'var(--secondary)', fontSize: '20px', padding: '0 8px' }}>→</div>}
            </div>
          ))}
          {reviews.length > 6 && <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', padding: '0 16px' }}>+{reviews.length - 6} more blocks</div>}
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Stats bar */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {[
            { label: 'Total Reviews', value: reviews.length, color: 'var(--secondary)' },
            { label: 'Avg Rating', value: reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) + ' ★' : '—', color: '#f59e0b' },
            { label: 'Verified Blocks', value: reviews.length, color: '#2563eb' },
          ].map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: '10px', padding: '16px 24px', border: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: s.color, fontWeight: '700' }}>{s.value}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}><div className="spinner" /></div>
        ) : reviews.length === 0 ? (
          <div className="empty-state"><div className="icon">⛓️</div><p>No blockchain reviews yet. Visit a place and submit a review!</p></div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Block #</th>
                  <th>Transaction Hash</th>
                  <th>Reviewer</th>
                  <th>Place</th>
                  <th>Rating</th>
                  <th>Review</th>
                  <th>Timestamp</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map(r => (
                  <tr key={r._id}>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--secondary)', fontWeight: '700' }}>#{r.block_number}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                      <span title={r.blockchain_tx_hash}>{truncateHash(r.blockchain_tx_hash)}</span>
                    </td>
                    <td style={{ fontSize: '13px', fontWeight: '600' }}>{r.user_id?.name || 'Anonymous'}</td>
                    <td style={{ fontSize: '13px' }}>{r.place_id?.name}<br /><span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.place_id?.location?.city}</span></td>
                    <td style={{ color: '#f59e0b', fontWeight: '700' }}>{'★'.repeat(r.rating)}</td>
                    <td style={{ fontSize: '12px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={r.comment}>{r.comment}</td>
                    <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{formatDate(r.createdAt)}</td>
                    <td><span style={{ background: '#d1fae5', color: '#059669', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>✓ Verified</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function EnvironmentPage() {
  const [envData, setEnvData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/environment').then(r => setEnvData(r.data)).finally(() => setLoading(false));
  }, []);

  const getStatusIcon = (status) => ({ Excellent: '🟢', Good: '🟡', Moderate: '🟠', Poor: '🔴' }[status] || '⚪');

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🌿 Eco Monitor</h1>
          <p className="page-subtitle">Real-time environmental conditions at each tourism destination</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Legend */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {[['Excellent', '#2563eb'], ['Good', '#059669'], ['Moderate', '#d97706'], ['Poor', '#dc2626']].map(([status, color]) => (
            <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'white', padding: '8px 16px', borderRadius: '8px', border: `1px solid ${color}40` }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
              <span style={{ fontSize: '13px', fontWeight: '600', color }}>{status}</span>
            </div>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}><div className="spinner" /></div>
        ) : envData.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🌿</div>
            <p>No environmental data available. Admin can add eco monitoring data for each place.</p>
          </div>
        ) : (
          <div className="grid-2">
            {envData.map(d => (
              <div key={d._id}>
                <div style={{ background: 'white', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', padding: '16px 20px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>{d.place_id?.name}</div>
                      <div style={{ fontSize: '12px', opacity: 0.75 }}>📍 {d.place_id?.location?.city}</div>
                    </div>
                    <div style={{ fontSize: '1.5rem' }}>{getStatusIcon(d.status)}</div>
                  </div>
                  <div style={{ padding: '16px' }}>
                    <EnvironmentStatus data={d} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
