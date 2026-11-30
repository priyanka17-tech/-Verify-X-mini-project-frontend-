import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [role, setRole] = useState('student');
  const [form, setForm] = useState({
    name: '',
    email: '',
    institutionId: '',
    department: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.department.trim()) next.department = 'Department is required.';
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    const res = register({ ...form, role });
    if (!res.ok) {
      setServerError(res.error);
      return;
    }

    navigate('/dashboard');
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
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
                VerifyX Registration
              </span>
            </div>

            <h2 className="serif-heading" style={{ fontSize: '2.4rem', color: '#FFFFFF', lineHeight: 1.15, marginBottom: '16px' }}>
              Create Your Institutional Account
            </h2>
            <p style={{ color: '#CBD5E1', maxWidth: '420px', fontSize: '1rem' }}>
              Register as a Student or Employee to submit official documents for verification and
              track every review milestone in real time.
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
              Demo Persistence
            </strong>
            New registrations are stored in browser LocalStorage for demonstration purposes. Admin
            accounts are pre-provisioned by the institution.
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="card auth-card" style={{ maxWidth: '500px' }}>
            <h1 className="serif-heading" style={{ fontSize: '1.9rem', color: 'var(--navy-900)', marginBottom: '6px' }}>
              Register Account
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Choose Student or Employee registration below.
            </p>

            <div
              className="role-tabs"
              style={{ gridTemplateColumns: '1fr 1fr' }}
              role="tablist"
              aria-label="Registration Type"
            >
              <button
                type="button"
                className={`role-tab ${role === 'student' ? 'active' : ''}`}
                onClick={() => setRole('student')}
              >
                Student Registration
              </button>
              <button
                type="button"
                className={`role-tab ${role === 'employee' ? 'active' : ''}`}
                onClick={() => setRole('employee')}
              >
                Employee Registration
              </button>
            </div>

            {serverError && (
              <div className="alert-banner alert-error" style={{ marginBottom: '16px' }}>
                <AlertCircle size={17} />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Ananya Kulkarni"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">
                  Institutional Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className="form-input"
                  placeholder="name@verifyx.edu"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-id">
                    {role === 'student' ? 'Roll / Enrollment ID' : 'Employee ID'}
                  </label>
                  <input
                    id="reg-id"
                    type="text"
                    className="form-input"
                    placeholder={role === 'student' ? 'STU-2026-XXXX' : 'EMP-2026-XXXX'}
                    value={form.institutionId}
                    onChange={(e) => updateField('institutionId', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-phone">
                    Phone Number
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    className="form-input"
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-dept">
                  Department / Office
                </label>
                <input
                  id="reg-dept"
                  type="text"
                  className="form-input"
                  placeholder={
                    role === 'student'
                      ? 'e.g. Computer Science & Engineering'
                      : 'e.g. Academic Administration'
                  }
                  value={form.department}
                  onChange={(e) => updateField('department', e.target.value)}
                />
                {errors.department && <span className="form-error">{errors.department}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-pass">
                    Password
                  </label>
                  <div className="input-with-icon">
                    <input
                      id="reg-pass"
                      type={showPassword ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Min 6 chars"
                      value={form.password}
                      onChange={(e) => updateField('password', e.target.value)}
                    />
                    <button
                      type="button"
                      className="input-icon-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {errors.password && <span className="form-error">{errors.password}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-confirm">
                    Confirm Password
                  </label>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                  />
                  {errors.confirmPassword && (
                    <span className="form-error">{errors.confirmPassword}</span>
                  )}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                Create {role === 'student' ? 'Student' : 'Employee'} Account
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '18px' }}>
              Already registered?{' '}
              <Link to="/login" style={{ color: 'var(--navy-800)', fontWeight: 600 }}>
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
