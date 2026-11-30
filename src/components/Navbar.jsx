import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorNav = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="public-navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <span className="brand-icon-wrap">
            <ShieldCheck size={22} strokeWidth={2.2} />
          </span>
          <span className="brand-text">
            <span className="brand-name">VerifyX</span>
            <span className="brand-tagline">Institutional Verification</span>
          </span>
        </Link>

        <nav className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          <button
            type="button"
            className="nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => handleAnchorNav('about')}
          >
            About
          </button>
          <button
            type="button"
            className="nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => handleAnchorNav('services')}
          >
            Services
          </button>
          <button
            type="button"
            className="nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => handleAnchorNav('contact')}
          >
            Contact
          </button>
          <Link to="/track" className="nav-link" onClick={() => setMobileOpen(false)}>
            Track Document
          </Link>
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <Link
              to={currentUser.role === 'admin' ? '/admin' : '/dashboard'}
              className="btn btn-primary btn-sm"
            >
              Open Portal
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
