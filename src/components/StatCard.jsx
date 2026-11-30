export default function StatCard({ label, value, icon: Icon, tone = 'navy', helper }) {
  const toneStyles = {
    navy: { bg: 'var(--navy-50)', color: 'var(--navy-900)' },
    gold: { bg: 'var(--gold-100)', color: 'var(--gold-700)' },
    green: { bg: 'var(--status-approved-bg)', color: 'var(--status-approved-text)' },
    amber: { bg: 'var(--status-pending-bg)', color: 'var(--status-pending-text)' },
    red: { bg: 'var(--status-rejected-bg)', color: 'var(--status-rejected-text)' },
  };

  const style = toneStyles[tone] || toneStyles.navy;

  return (
    <div className="card stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {helper && (
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{helper}</div>
        )}
      </div>
      {Icon && (
        <div className="stat-icon" style={{ backgroundColor: style.bg, color: style.color }}>
          <Icon size={20} strokeWidth={2} />
        </div>
      )}
    </div>
  );
}
