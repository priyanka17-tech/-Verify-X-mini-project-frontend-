import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Info,
  UploadCloud,
  X,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import { DOCUMENT_CATEGORIES } from '../services/demoData';
import { useDocuments } from '../context/DocumentContext';

const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function UploadDocumentPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(DOCUMENT_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [uploadDate, setUploadDate] = useState(new Date().toISOString().slice(0, 10));
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [submittedDoc, setSubmittedDoc] = useState(null);

  const fileInputRef = useRef(null);
  const { uploadDocument } = useDocuments();
  const navigate = useNavigate();

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFileSelect = (selected) => {
    setError('');
    if (!selected) return;

    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setError('Unsupported file format. Please upload a PDF, JPG, or PNG file.');
      return;
    }

    if (selected.size > MAX_SIZE_BYTES) {
      setError('File size exceeds the 5 MB limit.');
      return;
    }

    setFile(selected);
    if (!title.trim()) {
      setTitle(selected.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }

    if (selected.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        // Keep LocalStorage safe by storing image data URLs only if under ~600KB
        if (typeof reader.result === 'string' && reader.result.length < 750000) {
          setPreviewUrl(reader.result);
        } else {
          setPreviewUrl(URL.createObjectURL(selected));
        }
      };
      reader.readAsDataURL(selected);
    } else {
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    handleFileSelect(dropped);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Please select or drag-and-drop a document file first.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a document title.');
      return;
    }

    setUploading(true);
    setProgress(15);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          const created = uploadDocument({
            title,
            category,
            description,
            uploadDate,
            fileName: file.name,
            fileType: file.type,
            fileSize: formatBytes(file.size),
            previewUrl: previewUrl.startsWith('data:') ? previewUrl : '',
          });
          setUploading(false);
          setSubmittedDoc(created);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const resetForm = () => {
    setTitle('');
    setCategory(DOCUMENT_CATEGORIES[0]);
    setDescription('');
    setFile(null);
    setPreviewUrl('');
    setProgress(0);
    setSubmittedDoc(null);
    setError('');
  };

  return (
    <PortalLayout title="Upload Document">
      <div className="page-header">
        <div>
          <h2 className="page-heading">Submit Document for Verification</h2>
          <p className="page-subheading">
            Upload PDF, JPG, or PNG documents (max 5 MB) for institutional review.
          </p>
        </div>
      </div>

      <div className="alert-banner alert-info" style={{ marginBottom: '22px' }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          <strong>Demo Storage Separation:</strong> Document metadata and small previews are stored
          in browser LocalStorage for this college demo. In production, files are encrypted and
          uploaded to secure server-side object storage.
        </span>
      </div>

      {submittedDoc ? (
        <div className="card card-padded" style={{ maxWidth: '640px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <CheckCircle2 size={32} color="var(--status-approved-text)" />
            <div>
              <h3 style={{ color: 'var(--navy-900)', fontSize: '1.25rem' }}>
                Document Submitted Successfully
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Tracking ID: <strong className="mono-text">{submittedDoc.id}</strong>
              </p>
            </div>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Your document <strong>{submittedDoc.title}</strong> is now in the{' '}
            <strong>Pending</strong> queue and visible to the Verification Administrator.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate(`/track?id=${submittedDoc.id}`)}
            >
              Track Document Status
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/documents')}>
              Go to My Documents
            </button>
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Upload Another
            </button>
          </div>
        </div>
      ) : (
        <div className="upload-layout">
          <form className="card card-padded" onSubmit={handleSubmit}>
            {error && (
              <div className="alert-banner alert-error" style={{ marginBottom: '16px' }}>
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{error}</span>
              </div>
            )}

            {/* Drag and Drop Area */}
            <div className="form-group">
              <label className="form-label">Document File (PDF, JPG, PNG &bull; Max 5 MB)</label>
              <div
                className={`dropzone ${dragging ? 'dragging' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                />
                <UploadCloud size={34} color="var(--navy-700)" style={{ marginBottom: '10px' }} />
                <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                  Drag &amp; drop your file here, or click to browse
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Supported formats: PDF, JPG, PNG up to 5 MB
                </div>
              </div>
            </div>

            {file && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--navy-50)',
                  marginBottom: '16px',
                  fontSize: '0.86rem',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--navy-900)' }}>
                  <FileText size={16} />
                  <strong>{file.name}</strong> ({formatBytes(file.size)})
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setFile(null);
                    setPreviewUrl('');
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="doc-title">
                Document Title
              </label>
              <input
                id="doc-title"
                type="text"
                className="form-input"
                placeholder="e.g. B.Tech Semester VII Grade Sheet"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="doc-cat">
                  Document Category
                </label>
                <select
                  id="doc-cat"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {DOCUMENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="doc-date">
                  Upload Date
                </label>
                <input
                  id="doc-date"
                  type="date"
                  className="form-input"
                  value={uploadDate}
                  onChange={(e) => setUploadDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="doc-desc">
                Document Description
              </label>
              <textarea
                id="doc-desc"
                className="form-textarea"
                placeholder="State the purpose of verification (e.g. Scholarship renewal, placement dossier)..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {uploading && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>Uploading &amp; generating verification ID...</span>
                  <span>{progress}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={uploading}>
              <UploadCloud size={18} />
              {uploading ? 'Submitting Document...' : 'Submit for Verification'}
            </button>
          </form>

          {/* File Preview Card */}
          <div className="card card-padded">
            <h3 className="card-title" style={{ marginBottom: '14px' }}>
              Live File Preview
            </h3>
            <div className="file-preview-box">
              {!file ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  <FileText size={36} style={{ marginBottom: '8px', opacity: 0.5 }} />
                  <p>Select a PDF, JPG, or PNG file to preview it before submission.</p>
                </div>
              ) : file.type.startsWith('image/') && previewUrl ? (
                <img src={previewUrl} alt="Selected document preview" className="file-preview-img" />
              ) : (
                <div style={{ color: 'var(--navy-900)' }}>
                  <FileText size={42} color="var(--navy-700)" style={{ marginBottom: '10px' }} />
                  <div style={{ fontWeight: 600 }}>{file.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {file.type} &bull; {formatBytes(file.size)}
                  </div>
                  <div
                    style={{
                      marginTop: '12px',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    PDF document ready for institutional verification queue.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
