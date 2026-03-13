import { formatDate, formatCurrency, getStatusColor, truncateHash } from '../utils/helpers';

export default function TransactionTable({ transactions }) {
  if (!transactions?.length) return (
    <div className="empty-state"><div className="icon">📋</div><p>No transactions found</p></div>
  );

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Transaction</th>
            <th>User</th>
            <th>Place</th>
            <th>Amount</th>
            <th>Tokens</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t._id}>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                #{t._id.slice(-8)}
              </td>
              <td>
                <div style={{ fontWeight: '600', fontSize: '13px' }}>{t.user_id?.name || '—'}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t.user_id?.email}</div>
              </td>
              <td style={{ fontSize: '13px' }}>{t.place_id?.name || '—'}</td>
              <td style={{ fontWeight: '600', color: 'var(--primary)' }}>{formatCurrency(t.amount || 0)}</td>
              <td>
                {t.token_reward > 0
                  ? <span style={{ color: 'var(--accent)', fontWeight: '700' }}>🪙 +{t.token_reward}</span>
                  : <span style={{ color: 'var(--text-muted)' }}>—</span>}
              </td>
              <td style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{formatDate(t.createdAt)}</td>
              <td><span className={`badge badge-${getStatusColor(t.status)}`}>{t.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
