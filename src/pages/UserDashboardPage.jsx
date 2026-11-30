import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  Files,
  UploadCloud,
  XCircle,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import NotificationItem from '../components/Notification';
import { useAuth } from '../context/AuthContext';
import { useDocuments } from '../context/DocumentContext';

export default function UserDashboardPage() {
  const { currentUser } = useAuth();
  const { userDocuments, notifications, markNotificationRead } = useDocuments();
  const navigate = useNavigate();

  const totalDocs = userDocuments.length;
  const approvedDocs = userDocuments.filter((d) => d.status === 'Approved').length;
  const pendingDocs = userDocuments.filter(
    (d) => d.status === 'Pending' || d.status === 'Under Review'
  ).length;
  const rejectedDocs = userDocuments.filter((d) => d.status === 'Rejected').length;

  const recentDocuments = userDocuments.slice(0, 5);
  const recentActivity = userDocuments
    .flatMap((doc) =>
      doc.history.map((h) => ({
        ...h,
        docId: doc.id,
        docTitle: doc.title,
      }))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 5);

  return (
    <PortalLayout title="Overview Dashboard">
      <div className="page-header">
        <div>
          <h2 className="page-heading">Welcome back, {currentUser?.name}</h2>
          <p className="page-subheading">
            {currentUser?.department} &bull; ID:{' '}
            <span className="mono-text">{currentUser?.institutionId}</span>
          </p>
        </div>

        <Link to="/upload" className="btn btn-primary">
          <UploadCloud size={18} /> Upload New Document
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <StatCard label="Total Documents" value={totalDocs} icon={Files} tone="navy" />
        <StatCard label="Approved Documents" value={approvedDocs} icon={CheckCircle2} tone="green" />
        <StatCard
          label="Pending / Under Review"
          value={pendingDocs}
          icon={Clock}
          tone="amber"
        />
        <StatCard label="Rejected Documents" value={rejectedDocs} icon={XCircle} tone="red" />
      </div>

      <div className="dashboard-split">
        {/* Recent Documents */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Documents</h3>
            <Link to="/documents" className="btn btn-ghost btn-sm">
              View All <ArrowRight size={15} />
            </Link>
          </div>

          {recentDocuments.length === 0 ? (
            <div className="empty-state">
              <FileText size={36} />
              <p>You have not uploaded any documents yet.</p>
              <Link to="/upload" className="btn btn-primary btn-sm" style={{ marginTop: '12px' }}>
                Upload Your First Document
              </Link>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDocuments.map((doc) => (
                    <tr
                      key={doc.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/track?id=${doc.id}`)}
                    >
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{doc.title}</div>
                        <div className="mono-text" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {doc.id}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {doc.category}
                      </td>
                      <td style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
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
          )}
        </div>

        {/* Notifications & Recent Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={17} /> Notifications
              </h3>
              <Link to="/history" className="btn btn-ghost btn-sm">
                View All
              </Link>
            </div>
            <div>
              {notifications.length === 0 ? (
                <div className="empty-state" style={{ padding: '28px 16px' }}>
                  <p>No notifications yet.</p>
                </div>
              ) : (
                notifications.slice(0, 3).map((n) => (
                  <NotificationItem key={n.id} notification={n} onMarkRead={markNotificationRead} />
                ))
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Recent Activity</h3>
            </div>
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {recentActivity.length === 0 ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>No activity recorded.</p>
              ) : (
                recentActivity.map((item, idx) => (
                  <div
                    key={`${item.docId}-${idx}`}
                    style={{
                      borderLeft: '2px solid var(--gold-500)',
                      paddingLeft: '12px',
                    }}
                  >
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                      {item.docTitle} &bull; {item.status}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {item.remark}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                      {new Date(item.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
