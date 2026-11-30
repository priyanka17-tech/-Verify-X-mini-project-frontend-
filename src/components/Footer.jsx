import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: '#FFFFFF', marginBottom: '14px' }}>
              <span className="brand-icon-wrap" style={{ border: '1px solid rgba(194,155,71,0.4)' }}>
                <ShieldCheck size={20} />
              </span>
              <span className="brand-text">
                <span className="brand-name" style={{ color: '#FFFFFF' }}>VerifyX</span>
                <span className="brand-tagline" style={{ color: 'var(--gold-500)' }}>
                  Secure Digital Document Verification
                </span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', maxWidth: '360px', lineHeight: 1.65 }}>
              An institutional-grade digital document verification and real-time tracking portal
              built for academic institutions, students, and administrative staff.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Portal Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/track">Track Document</Link></li>
              <li><Link to="/login">Portal Login</Link></li>
              <li><Link to="/register">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Verification Services</h4>
            <ul className="footer-links">
              <li>Academic Transcripts</li>
              <li>Provisional Degrees</li>
              <li>Bonafide Certificates</li>
              <li>Employment Records</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Registrar Helpdesk</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="var(--gold-500)" /> registrar@verifyx.edu
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="var(--gold-500)" /> +91 11 2659 7135
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="var(--gold-500)" /> Academic Records Block, Wing B
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} VerifyX College Project. All rights reserved.</span>
          <span>Frontend Demo Mode &mdash; LocalStorage persistence (Backend integration planned)</span>
        </div>
      </div>
    </footer>
  );
}
