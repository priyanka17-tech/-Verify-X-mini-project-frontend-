import { Calendar, Eye, FileText, FolderOpen } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function DocumentCard({ document, onViewDetails, onTrack }) {
  return (
    <div className="card card-padded card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'var(--navy-50)',
              color: 'var(--navy-900)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FileText size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--navy-900)' }}>
              {document.title}
            </h3>
            <span className="mono-text" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              {document.id}
            </span>
          </div>
        </div>
        <StatusBadge status={document.status} />
      </div>

      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        {document.description || 'No additional description provided.'}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-light)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <FolderOpen size={14} /> {document.category}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Calendar size={14} /> {document.uploadDate}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onViewDetails(document)}>
          <Eye size={15} /> View Details
        </button>
        {onTrack && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onTrack(document.id)}>
            Track Timeline
          </button>
        )}
      </div>
    </div>
  );
}
