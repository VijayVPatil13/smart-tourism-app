export default function EnvironmentStatus({ data }) {
  if (!data) return null;
  const metrics = [
    { label: 'AQI', value: data.aqi, unit: '', icon: '💨', good: v => v < 50, warn: v => v < 100 },
    { label: 'Temperature', value: data.temperature, unit: '°C', icon: '🌡️', good: v => v < 30, warn: v => v < 38 },
    { label: 'Humidity', value: data.humidity, unit: '%', icon: '💧', good: v => v < 70, warn: v => v < 85 },
    { label: 'CO₂ Level', value: data.co2_level, unit: 'ppm', icon: '🌫️', good: v => v < 450, warn: v => v < 600 },
    { label: 'Noise', value: data.noise_level, unit: 'dB', icon: '🔊', good: v => v < 55, warn: v => v < 70 },
    { label: 'Crowd', value: data.crowd_density, unit: '', icon: '👥', good: v => v === 'Low', warn: v => v === 'Moderate' },
  ];

  const getColor = (metric) => {
    if (metric.good(metric.value)) return '#059669';
    if (metric.warn(metric.value)) return '#d97706';
    return '#dc2626';
  };

  const statusColors = { Excellent: '#2563eb', Good: '#059669', Moderate: '#d97706', Poor: '#dc2626' };

  return (
    <div style={{ background: 'white', borderRadius: '16px', padding: '20px', border: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Environmental Data</h3>
        <span style={{
          padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
          background: statusColors[data.status] + '22', color: statusColors[data.status],
          border: `1px solid ${statusColors[data.status]}`,
        }}>🌿 {data.status}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {metrics.map(m => (
          <div key={m.label} style={{
            background: '#f8fafc', borderRadius: '10px', padding: '12px',
            borderLeft: `3px solid ${getColor(m)}`,
          }}>
            <div style={{ fontSize: '18px', marginBottom: '4px' }}>{m.icon}</div>
            <div style={{ fontSize: '16px', fontWeight: '700', color: getColor(m) }}>
              {m.value}{m.unit}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>{m.label}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px', textAlign: 'right' }}>
        Last updated: {new Date(data.recorded_at || data.createdAt).toLocaleString()}
      </p>
    </div>
  );
}
