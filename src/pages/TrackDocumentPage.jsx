import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  FileSearch,
  SearchCheck,
  ShieldAlert,
  UploadCloud,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import PublicLayout from '../layouts/PublicLayout';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useDocuments } from '../context/DocumentContext';

const SAMPLE_IDS = ['VX-2026-1041', 'VX-2026-1054', 'VX-2026-1062'];

export default function TrackDocumentPage() {
  const { currentUser } = useAuth();
  const { documents } = useDocuments();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') || 'VX-2026-1041';

  const [query, setQuery] = useState(initialId);
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQuery(paramId);
      setActiveId(paramId);
    }
  }, [searchParams]);

  const doc = documents.find((d) => d.id.toLowerCase() === activeId.trim().toLowerCase());

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setActiveId(query.trim());
    setSearchParams({ id: query.trim() });
  };

  const getTimelineSteps = (targetDoc) => {
    if (!targetDoc) return [];
    const status = targetDoc.status;
    const isRejected = status === 'Rejected';
    const isApproved = status === 'Approved';
    const isReview = status === 'Under Review';

    return [
      {
        title: '1. Document Submitted',
        desc: `Uploaded by ${targetDoc.ownerName} on ${targetDoc.uploadDate}`,
        state: 'completed',
        Icon: UploadCloud,
      },
      {
        title: '2. Under Review',
        desc: isReview
          ? 'Verification officer is currently reviewing the document.'
          : isApproved || isRejected
          ? 'Institutional inspection completed.'
          : 'Queued for Verification Officer assignment.',
        state: isReview ? 'active' : isApproved || isRejected ? 'completed' : 'pending',
        Icon: FileSearch,
      },
      {
        title: '3. Verification Completed',
        desc: isApproved
          ? `Approved on ${targetDoc.verificationDate || targetDoc.uploadDate}`
          : isRejected
          ? `Rejected on ${targetDoc.verificationDate || targetDoc.uploadDate}`
          : 'Awaiting final verification decision.',
        state: isApproved ? 'completed' : isRejected ? 'rejected' : 'pending',
        Icon: isRejected ? ShieldAlert : isApproved ? CheckCircle2 : Clock,
      },
    ];
  };

  const content = (
    <div style={{ maxWidth: '940px', margin: currentUser ? '0' : '40px auto', padding: currentUser ? '0' : '0 24px 60px' }}>
      <div className="page-header">
        <div>
          <h2 className="page-heading">Track Document Verification</h2>
          <p className="page-subheading">
            Enter a VerifyX Document ID to inspect its live verification timeline and remarks.
          </p>
        </div>
      </div>

      {/* Search Card */}
      <div className="card card-padded" style={{ marginBottom: '24px' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            style={{ flex: 1, minWidth: '240px' }}
            placeholder="Enter Document ID (e.g. VX-2026-1041)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <SearchCheck size={18} /> Track Document
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '12px', fontSize: '0.82rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Sample IDs:</span>
          {SAMPLE_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="btn btn-outline btn-sm mono-text"
              onClick={() => {
                setQuery(id);
                setActiveId(id);
                setSearchParams({ id });
              }}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      {!doc ? (
        <div className="card card-padded empty-state">
          <SearchCheck size={40} />
          <h3 style={{ color: 'var(--navy-900)', marginBottom: '6px' }}>Document Not Found</h3>
          <p>
            No document matched ID <strong className="mono-text">{activeId}</strong>. Please check
            the ID and try again.
          </p>
        </div>
      ) : (
        <div className="card card-padded">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '16px',
              flexWrap: 'wrap',
              paddingBottom: '18px',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <div>
              <span className="mono-text" style={{ color: 'var(--gold-700)', fontWeight: 600 }}>
                {doc.id}
              </span>
              <h3 className="serif-heading" style={{ fontSize: '1.65rem', color: 'var(--navy-900)', marginTop: '2px' }}>
                {doc.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {doc.category} &bull; Submitted by {doc.ownerName} ({doc.ownerInstitutionId})
              </p>
            </div>
            <StatusBadge status={doc.status} />
          </div>

          {/* Key Dates & Metadata */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '14px',
              marginTop: '18px',
            }}
          >
            <div style={{ padding: '12px 14px', backgroundColor: 'var(--bg-subtle)', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Submission Date</div>
              <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.uploadDate}</div>
            </div>
            <div style={{ padding: '12px 14px', backgroundColor: 'var(--bg-subtle)', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Verification Date</div>
              <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                {doc.verificationDate || 'In Progress'}
              </div>
            </div>
            <div style={{ padding: '12px 14px', backgroundColor: 'var(--bg-subtle)', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Current Status</div>
              <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.status}</div>
            </div>
          </div>

          {/* 3-Step Verification Timeline */}
          <h4 style={{ marginTop: '26px', color: 'var(--navy-900)', fontSize: '1rem' }}>
            Verification Timeline
          </h4>
          <div className="timeline-list">
            {getTimelineSteps(doc).map((step) => {
              const Icon = step.Icon;
              return (
                <div key={step.title} className={`timeline-step ${step.state}`}>
                  <div className="timeline-marker">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{step.title}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {step.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Admin Remarks & Rejection Reason */}
          <div
            style={{
              padding: '16px',
              borderRadius: '10px',
              backgroundColor: 'var(--navy-50)',
              border: '1px solid var(--navy-100)',
              marginBottom: '16px',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy-900)', marginBottom: '4px' }}>
              Admin Remarks
            </div>
            <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{doc.adminRemarks}</div>
          </div>

          {doc.status === 'Rejected' && doc.rejectionReason && (
            <div className="alert-banner alert-error" style={{ marginBottom: '20px' }}>
              <div>
                <strong>Rejection Reason:</strong> {doc.rejectionReason}
              </div>
            </div>
          )}

          {/* Status Change Audit Log */}
          <h4 style={{ marginTop: '22px', marginBottom: '12px', color: 'var(--navy-900)', fontSize: '0.95rem' }}>
            Status Change Records
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {doc.history.map((entry, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-light)',
                  fontSize: '0.85rem',
                }}
              >
                <div>
                  <strong>{entry.status}</strong> &mdash; {entry.remark}
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Updated by: {entry.actor}
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {new Date(entry.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  if (currentUser) {
    return <PortalLayout title="Track Document">{content}</PortalLayout>;
  }

  return <PublicLayout>{content}</PublicLayout>;
}
