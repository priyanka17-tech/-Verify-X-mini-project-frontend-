import { NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  ClipboardCheck,
  FileCheck2,
  Files,
  LayoutDashboard,
  LogOut,
  SearchCheck,
  ShieldCheck,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, onClose }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = currentUser?.role === 'admin';

  const navItems = isAdmin
    ? [
        { to: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard, end: true },
        { to: '/admin/review', label: 'Document Review', icon: ClipboardCheck },
        { to: '/admin/users', label: 'User Management', icon: Users },
        { to: '/track', label: 'Track Verification', icon: SearchCheck },
        { to: '/history', label: 'History & Alerts', icon: Bell },
      ]
    : [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/upload', label: 'Upload Document', icon: UploadCloud },
        { to: '/documents', label: 'My Documents', icon: Files },
        { to: '/track', label: 'Track Document', icon: SearchCheck },
        { to: '/history', label: 'History & Alerts', icon: Bell },
      ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className={`sidebar-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`portal-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <NavLink to="/" className="sidebar-brand" onClick={onClose}>
            <span className="brand-icon-wrap">
              <ShieldCheck size={20} />
            </span>
            <span className="brand-name">VerifyX</span>
          </NavLink>
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-role-pill">
          <span style={{ color: '#CBD5E1' }}>Portal Access</span>
          <span className="sidebar-role-label">{currentUser?.role}</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div
          style={{
            margin: '0 14px 12px',
            padding: '10px 12px',
            borderRadius: '8px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            fontSize: '0.76rem',
            color: '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <FileCheck2 size={15} color="var(--gold-500)" style={{ flexShrink: 0 }} />
          <span>Demo Storage Active (LocalStorage)</span>
        </div>

        <div className="sidebar-footer">
          <button type="button" className="sidebar-logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
