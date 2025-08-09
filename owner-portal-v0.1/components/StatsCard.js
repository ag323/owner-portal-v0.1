
export default function StatsCard({ title, value, sub }) {
  return (
    <div style={{ padding: 16, border: '1px solid #eee', borderRadius: 12, minWidth: 200 }}>
      <div style={{ fontSize: 12, color: '#666' }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700 }}>{value}</div>
      {sub ? <div style={{ fontSize: 12, color: '#999' }}>{sub}</div> : null}
    </div>
  );
}
