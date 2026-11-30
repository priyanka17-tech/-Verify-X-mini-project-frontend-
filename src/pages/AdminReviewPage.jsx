import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileText,
  Search,
  User,
  X,
  XCircle,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import StatusBadge from '../components/StatusBadge';
import { DOCUMENT_CATEGORIES, DOCUMENT_STATUSES } from '../services/demoData';
import { useDocuments } from '../context/DocumentContext';

export default function AdminReviewPage() {
  const { documents, updateDocumentStatus } = useDocuments();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionError, setActionError] = useState('');

  const filtered = documents.filter((doc) => {
    const q = search.toLowerCase();
    const matchesSearch =
      doc.title.toLowerCase().includes(q) ||
      doc.id.toLowerCase().includes(q) ||
      doc.ownerName.toLowerCase().includes(q) ||
      doc.ownerInstitutionId.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || doc.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const openReviewModal = (doc) => {
    setSelectedDoc(doc);
    setRemarks(doc.adminRemarks || '');
    setRejectionReason(doc.rejectionReason || '');
    setActionError('');
  };

  const handleAction = (newStatus) => {
    setActionError('');
    if (newStatus === 'Rejected' && !rejectionReason.trim()) {
      setActionError('Please enter a clear rejection reason before rejecting this document.');
      return;
    }

    const ok = updateDocumentStatus(
      selectedDoc.id,
      newStatus,
      remarks.trim() ||
        (newStatus === 'Approved'
          ? 'Verified and approved by Administrator.'
          : newStatus === 'Under Review'
          ? 'Document marked Under Review.'
          : 'Document rejected after verification review.'),
      newStatus === 'Rejected' ? rejectionReason.trim() : ''
    );

    if (ok) {
      setSelectedDoc(null);
    }
  };

  return (
    <PortalLayout title="Admin Document Review">
      <div className="page-header">
        <div>
          <h2 className="page-heading">Document Verification Queue</h2>
          <p className="page-subheading">
            Inspect submitted files, verify applicant details, and approve or reject documents with
            official remarks.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="form-input"
              placeholder="Search by document title, ID, applicant name, or roll/emp ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '160px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {DOCUMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '190px' }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {DOCUMENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <ClipboardCheck size={38} />
            <p>No documents match your filter criteria.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Applicant</th>
                  <th>Category</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Review Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.title}</div>
                      <div className="mono-text" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {doc.id} &bull; {doc.fileName}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{doc.ownerName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                        {doc.ownerRole} ({doc.ownerInstitutionId})
                      </div>
                    </td>
                    <td>{doc.category}</td>
                    <td>{doc.uploadDate}</td>
                    <td>
                      <StatusBadge status={doc.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openReviewModal(doc)}
                      >
                        <ClipboardCheck size={14} /> Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Admin Review Modal */}
      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="card-title">{selectedDoc.title}</h3>
                <span className="mono-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {selectedDoc.id} &bull; {selectedDoc.category}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedDoc(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Applicant Details */}
              <div
                style={{
                  padding: '14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={18} color="var(--navy-900)" />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                      {selectedDoc.ownerName}{' '}
                      <span style={{ fontWeight: 400, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                        ({selectedDoc.ownerRole})
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {selectedDoc.ownerEmail} &bull; ID: {selectedDoc.ownerInstitutionId}
                    </div>
                  </div>
                </div>
                <StatusBadge status={selectedDoc.status} />
              </div>

              {/* File Preview */}
              <div className="file-preview-box" style={{ minHeight: '170px' }}>
                {selectedDoc.previewUrl ? (
                  <img
                    src={selectedDoc.previewUrl}
                    alt={selectedDoc.title}
                    className="file-preview-img"
                  />
                ) : (
                  <div>
                    <FileText size={36} color="var(--navy-700)" style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                      {selectedDoc.fileName}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {selectedDoc.fileType} &bull; {selectedDoc.fileSize} &bull; Uploaded{' '}
                      {selectedDoc.uploadDate}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                      {selectedDoc.description}
                    </div>
                  </div>
                )}
              </div>

              {actionError && (
                <div className="alert-banner alert-error">
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{actionError}</span>
                </div>
              )}

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="admin-remarks">
                  Admin Verification Remarks
                </label>
                <textarea
                  id="admin-remarks"
                  className="form-textarea"
                  style={{ minHeight: '72px' }}
                  placeholder="Enter ledger reference, inspection notes, or verification remarks..."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="rejection-reason">
                  Rejection Reason (Required only when rejecting)
                </label>
                <textarea
                  id="rejection-reason"
                  className="form-textarea"
                  style={{ minHeight: '72px' }}
                  placeholder="Explain clearly why the document is being rejected so the applicant can re-upload..."
                  value={rejectionReason}
                  onChange={(e) => {
                    setRejectionReason(e.target.value);
                    if (actionError) setActionError('');
                  }}
                />
              </div>
            </div>

            <div className="modal-footer" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleAction('Under Review')}
              >
                <FileSearch size={16} /> Mark Under Review
              </button>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleAction('Rejected')}
                >
                  <XCircle size={16} /> Reject
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={() => handleAction('Approved')}
                >
                  <CheckCircle2 size={16} /> Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
