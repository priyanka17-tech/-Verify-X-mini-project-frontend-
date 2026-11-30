import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertCircle,
  info: Info,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useAuth();

  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info;
        return (
          <div key={toast.id} className={`toast-item toast-${toast.type}`}>
            <Icon size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--navy-900)' }} />
            <div style={{ flex: 1, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
              {toast.message}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '2px',
              }}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default function NotificationItem({ notification, onMarkRead }) {
  const Icon = ICONS[notification.type] || Info;

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        padding: '14px 16px',
        borderBottom: '1px solid var(--border-light)',
        backgroundColor: notification.read ? 'transparent' : 'var(--navy-50)',
        alignItems: 'flex-start',
      }}
    >
      <Icon
        size={18}
        style={{
          marginTop: '2px',
          flexShrink: 0,
          color:
            notification.type === 'success'
              ? 'var(--status-approved-text)'
              : notification.type === 'error'
              ? 'var(--status-rejected-text)'
              : 'var(--navy-700)',
        }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
          <strong style={{ fontSize: '0.9rem', color: 'var(--navy-900)' }}>{notification.title}</strong>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {new Date(notification.timestamp).toLocaleString()}
          </span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
          {notification.message}
        </p>
        {!notification.read && onMarkRead && (
          <button
            type="button"
            onClick={() => onMarkRead(notification.id)}
            style={{
              marginTop: '6px',
              background: 'none',
              border: 'none',
              color: 'var(--navy-700)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Mark as read
          </button>
        )}
      </div>
    </div>
  );
}
