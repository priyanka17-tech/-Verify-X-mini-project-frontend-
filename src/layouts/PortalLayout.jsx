import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useDocuments } from '../context/DocumentContext';

export default function PortalLayout({ title, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser } = useAuth();
  const { notifications } = useDocuments();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const initials = currentUser?.name
    ? currentUser.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'VX';

  return (
    <div className="portal-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="portal-main">
        <header className="portal-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <h1 className="topbar-title">{title}</h1>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="notif-bell-btn"
              onClick={() => navigate('/history')}
              title="View notifications and verification history"
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className="notif-dot">{unreadCount}</span>}
            </button>

            <div className="topbar-user">
              <div className="user-avatar">{initials}</div>
              <div className="user-meta">
                <span className="user-name">{currentUser?.name}</span>
                <span className="user-role">
                  {currentUser?.role} &bull; {currentUser?.institutionId}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
