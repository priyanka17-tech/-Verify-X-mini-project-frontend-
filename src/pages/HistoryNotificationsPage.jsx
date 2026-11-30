import { Bell, CheckCheck, History } from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import NotificationItem from '../components/Notification';
import StatusBadge from '../components/StatusBadge';
import { useDocuments } from '../context/DocumentContext';

export default function HistoryNotificationsPage() {
  const { userDocuments, notifications, markNotificationRead, markAllNotificationsRead } =
    useDocuments();

  const historyRecords = userDocuments
    .flatMap((doc) =>
      doc.history.map((entry, idx) => ({
        id: `${doc.id}-${idx}`,
        docId: doc.id,
        docTitle: doc.title,
        ownerName: doc.ownerName,
        ...entry,
      }))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PortalLayout title="History & Notifications">
      <div className="page-header">
        <div>
          <h2 className="page-heading">Verification History &amp; Notifications</h2>
          <p className="page-subheading">
            Complete audit log of status transitions, admin remarks, and portal alerts.
          </p>
        </div>
      </div>

      <div className="dashboard-split">
        {/* Complete Verification History */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <History size={18} /> Status Change Records
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {historyRecords.length} events
            </span>
          </div>

          {historyRecords.length === 0 ? (
            <div className="empty-state">
              <p>No verification history recorded yet.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Status</th>
                    <th>Actor &amp; Remarks</th>
                    <th>Date &amp; Time</th>
                  </tr>
                </thead>
                <tbody>
                  {historyRecords.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>
                          {item.docTitle}
                        </div>
                        <div className="mono-text" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {item.docId}
                        </div>
                      </td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td>
                        <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                          {item.remark}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          By: {item.actor}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {new Date(item.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Notification Panel */}
        <div className="card" style={{ alignSelf: 'start' }}>
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={18} /> Notification Panel
            </h3>
            {unreadCount > 0 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={markAllNotificationsRead}
              >
                <CheckCheck size={15} /> Mark all read
              </button>
            )}
          </div>

          <div>
            {notifications.length === 0 ? (
              <div className="empty-state">
                <Bell size={30} />
                <p>You are all caught up.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  onMarkRead={markNotificationRead}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
