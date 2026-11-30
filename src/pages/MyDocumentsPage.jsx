import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, FileText, LayoutGrid, List, Search, UploadCloud, X } from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import DocumentCard from '../components/DocumentCard';
import StatusBadge from '../components/StatusBadge';
import { DOCUMENT_CATEGORIES, DOCUMENT_STATUSES } from '../services/demoData';
import { useDocuments } from '../context/DocumentContext';

export default function MyDocumentsPage() {
  const { userDocuments } = useDocuments();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const navigate = useNavigate();

  const filtered = userDocuments.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || doc.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <PortalLayout title="My Documents">
      <div className="page-header">
        <div>
          <h2 className="page-heading">My Submitted Documents</h2>
          <p className="page-subheading">
            Manage and inspect all documents you have submitted for institutional verification.
          </p>
        </div>
        <Link to="/upload" className="btn btn-primary">
          <UploadCloud size={18} /> Upload Document
        </Link>
      </div>

      <div className="card">
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="form-input"
              placeholder="Search by document title or ID..."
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

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('table')}
              title="Table View"
            >
              <List size={16} />
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('cards')}
              title="Card View"
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <FileText size={38} />
            <p>No documents match your current filters.</p>
          </div>
        ) : viewMode === 'cards' ? (
          <div
            style={{
              padding: '20px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '18px',
            }}
          >
            {filtered.map((doc) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                onViewDetails={setSelectedDoc}
                onTrack={(id) => navigate(`/track?id=${id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document Name</th>
                  <th>Document ID</th>
                  <th>Category</th>
                  <th>Upload Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {doc.fileName}
                      </div>
                    </td>
                    <td className="mono-text">{doc.id}</td>
                    <td>{doc.category}</td>
                    <td>{doc.uploadDate}</td>
                    <td>
                      <StatusBadge status={doc.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setSelectedDoc(doc)}
                      >
                        <Eye size={14} /> View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="card-title">{selectedDoc.title}</h3>
                <span className="mono-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {selectedDoc.id}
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Category: <strong>{selectedDoc.category}</strong>
                </span>
                <StatusBadge status={selectedDoc.status} />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  padding: '14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-subtle)',
                  fontSize: '0.86rem',
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>File Name:</span>{' '}
                  <strong>{selectedDoc.fileName}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>File Size:</span>{' '}
                  <strong>{selectedDoc.fileSize}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Upload Date:</span>{' '}
                  <strong>{selectedDoc.uploadDate}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Verification Date:</span>{' '}
                  <strong>{selectedDoc.verificationDate || 'Pending'}</strong>
                </div>
              </div>

              {selectedDoc.previewUrl && (
                <div className="file-preview-box">
                  <img
                    src={selectedDoc.previewUrl}
                    alt={selectedDoc.title}
                    className="file-preview-img"
                  />
                </div>
              )}

              <div>
                <div className="form-label">Description</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {selectedDoc.description || 'No description provided.'}
                </p>
              </div>

              <div>
                <div className="form-label">Admin Remarks</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--navy-900)' }}>
                  {selectedDoc.adminRemarks}
                </p>
              </div>

              {selectedDoc.status === 'Rejected' && selectedDoc.rejectionReason && (
                <div className="alert-banner alert-error">
                  <div>
                    <strong>Rejection Reason:</strong> {selectedDoc.rejectionReason}
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  const id = selectedDoc.id;
                  setSelectedDoc(null);
                  navigate(`/track?id=${id}`);
                }}
              >
                View Verification Timeline
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedDoc(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
