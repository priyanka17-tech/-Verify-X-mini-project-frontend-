import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Files,
  Users,
  XCircle,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useDocuments } from '../context/DocumentContext';

export default function AdminDashboardPage() {
  const { users } = useAuth();
  const { documents } = useDocuments();

  const totalUsers = users.length;
  const totalDocs = documents.length;
  const pendingReviews = documents.filter(
    (d) => d.status === 'Pending' || d.status === 'Under Review'
  ).length;
  const approvedDocs = documents.filter((d) => d.status === 'Approved').length;
  const rejectedDocs = documents.filter((d) => d.status === 'Rejected').length;

  const recentSubmissions = documents.slice(0, 6);
  const verificationActivity = documents
    .flatMap((doc) =>
      doc.history.map((h) => ({
        ...h,
        docId: doc.id,
        docTitle: doc.title,
      }))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 6);

  return (
    <PortalLayout title="Admin Command Dashboard">
      <div className="page-header">
        <div>
          <h2 className="page-heading">Admin Command Dashboard</h2>
          <p className="page-subheading">
            Institutional oversight of all submitted documents, verification queues, and user accounts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/admin/users" className="btn btn-outline">
            <Users size={17} /> User Management
          </Link>
          <Link to="/admin/review" className="btn btn-primary">
            <ClipboardCheck size={17} /> Review Queue ({pendingReviews})
          </Link>
        </div>
      </div>

      {/* 5 Stat Cards */}
      <div className="stats-grid stats-grid-5">
        <StatCard label="Total Users" value={totalUsers} icon={Users} tone="navy" />
        <StatCard label="Total Documents" value={totalDocs} icon={Files} tone="gold" />
        <StatCard label="Pending Reviews" value={pendingReviews} icon={Clock} tone="amber" />
        <StatCard label="Approved Documents" value={approvedDocs} icon={CheckCircle2} tone="green" />
        <StatCard label="Rejected Documents" value={rejectedDocs} icon={XCircle} tone="red" />
      </div>

      <div className="dashboard-split">
        {/* Recent Submissions */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Submissions</h3>
            <Link to="/admin/review" className="btn btn-ghost btn-sm">
              Open Review Desk <ArrowRight size={15} />
            </Link>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Applicant</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentSubmissions.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.title}</div>
                      <div className="mono-text" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {doc.id}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{doc.ownerName}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                        {doc.ownerRole} &bull; {doc.ownerInstitutionId}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {doc.uploadDate}
                    </td>
                    <td>
                      <StatusBadge status={doc.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Verification Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Verification Activity</h3>
            <Link to="/history" className="btn btn-ghost btn-sm">
              Full Log
            </Link>
          </div>
          <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {verificationActivity.map((item, idx) => (
              <div
                key={`${item.docId}-${idx}`}
                style={{
                  borderLeft: '2px solid var(--navy-700)',
                  paddingLeft: '12px',
                }}
              >
                <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                  <span className="mono-text">{item.docId}</span> &bull; {item.status}
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {item.remark}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                  {item.actor} &bull; {new Date(item.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
