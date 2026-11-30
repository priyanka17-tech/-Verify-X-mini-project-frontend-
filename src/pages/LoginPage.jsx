import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info, KeyRound, ShieldCheck } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your institutional email and password.');
      return;
    }

    const result = login(email, password, role);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
  };

  const fillDemoAccount = (demoRole, demoEmail, demoPassword) => {
    setRole(demoRole);
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
  };

  return (
    <PublicLayout hideFooter>
      <div className="auth-page">
        <div className="auth-brand-panel">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '36px' }}>
              <span className="brand-icon-wrap" style={{ border: '1px solid rgba(194,155,71,0.4)' }}>
                <ShieldCheck size={22} />
              </span>
              <span className="serif-heading" style={{ fontSize: '1.75rem', color: '#FFFFFF' }}>
                VerifyX Portal
              </span>
            </div>

            <h2 className="serif-heading" style={{ fontSize: '2.4rem', color: '#FFFFFF', lineHeight: 1.15, marginBottom: '16px' }}>
              Secure Institutional Access
            </h2>
            <p style={{ color: '#CBD5E1', maxWidth: '420px', fontSize: '1rem' }}>
              Sign in with your Student, Employee, or Administrator credentials to upload
              documents, monitor verification progress, or review pending submissions.
            </p>
          </div>

          <div
            style={{
              padding: '18px',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: '0.86rem',
              color: '#CBD5E1',
            }}
          >
            <strong style={{ color: 'var(--gold-500)', display: 'block', marginBottom: '6px' }}>
              Frontend Demo Notice
            </strong>
            This college project demonstration uses sample accounts and browser LocalStorage.
            Production authentication and encrypted server storage will be connected in the backend
            phase.
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="card auth-card">
            <h1 className="serif-heading" style={{ fontSize: '1.9rem', color: 'var(--navy-900)', marginBottom: '6px' }}>
              Sign In to VerifyX
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Select your portal role and enter your credentials.
            </p>

            <div className="role-tabs" role="tablist" aria-label="Portal Role">
              {['student', 'employee', 'admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={role === r}
                  className={`role-tab ${role === r ? 'active' : ''}`}
                  onClick={() => {
                    setRole(r);
                    setError('');
                  }}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            {error && (
              <div className="alert-banner alert-error" style={{ marginBottom: '16px' }}>
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">
                  Institutional Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  placeholder="name@verifyx.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="form-label" htmlFor="login-password">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotOpen(true);
                      setForgotSent(false);
                      setForgotEmail(email);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy-700)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="input-with-icon">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="input-icon-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '18px' }}>
              New Student or Employee?{' '}
              <Link to="/register" style={{ color: 'var(--navy-800)', fontWeight: 600 }}>
                Create an account
              </Link>
            </p>

            {/* Demo Quick-Fill */}
            <div className="demo-creds-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: 'var(--navy-900)' }}>
                <Info size={14} /> Demo Quick-Fill Credentials
              </div>
              <button
                type="button"
                className="demo-cred-btn"
                onClick={() => fillDemoAccount('student', 'aarav.sharma@verifyx.edu', 'Student@123')}
              >
                <span><strong>Student:</strong> aarav.sharma@verifyx.edu</span>
                <span className="mono-text">Student@123</span>
              </button>
              <button
                type="button"
                className="demo-cred-btn"
                onClick={() => fillDemoAccount('employee', 'meera.nair@verifyx.edu', 'Employee@123')}
              >
                <span><strong>Employee:</strong> meera.nair@verifyx.edu</span>
                <span className="mono-text">Employee@123</span>
              </button>
              <button
                type="button"
                className="demo-cred-btn"
                onClick={() => fillDemoAccount('admin', 'admin@verifyx.edu', 'Admin@123')}
              >
                <span><strong>Admin:</strong> admin@verifyx.edu</span>
                <span className="mono-text">Admin@123</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="modal-overlay" onClick={() => setForgotOpen(false)}>
          <div className="modal-box" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <KeyRound size={18} /> Reset Password (Demo)
              </h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setForgotOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="modal-body">
              {forgotSent ? (
                <div className="alert-banner alert-success">
                  <span>
                    Demo Notice: In production, a password reset link would be sent to{' '}
                    <strong>{forgotEmail}</strong>. For this demo, please use the quick-fill
                    credentials on the login screen.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                    Enter your registered institutional email to simulate a password recovery request.
                  </p>
                  <div className="form-group">
                    <label className="form-label" htmlFor="forgot-email">
                      Email Address
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      className="form-input"
                      placeholder="name@verifyx.edu"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Send Recovery Link
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}
