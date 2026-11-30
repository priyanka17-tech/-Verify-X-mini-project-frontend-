import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  FileBadge2,
  FileCheck,
  FileText,
  GraduationCap,
  Lock,
  SearchCheck,
  ShieldCheck,
  Stamp,
  UploadCloud,
} from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';

const SERVICES = [
  {
    icon: GraduationCap,
    title: 'Academic Transcripts',
    desc: 'Semester grade sheets and official academic transcripts verified against institutional registrar ledgers.',
  },
  {
    icon: Award,
    title: 'Degree & Provisional Certificates',
    desc: 'Authentic digital attestation for convocation degrees, provisional certificates, and diplomas.',
  },
  {
    icon: FileBadge2,
    title: 'Bonafide & Enrollment Proof',
    desc: 'Rapid verification of student enrollment status for scholarships, visas, and banking requirements.',
  },
  {
    icon: Briefcase,
    title: 'Employment & Service Records',
    desc: 'Faculty and staff appointment letters, tenure certificates, and prior experience verification.',
  },
  {
    icon: FileText,
    title: 'Identity & KYC Documents',
    desc: 'Structured review of institutional smart cards and official enrollment identification.',
  },
  {
    icon: Stamp,
    title: 'Audit-Ready Verification Logs',
    desc: 'Timestamped verification remarks, officer attribution, and downloadable tracking history.',
  },
];

export default function LandingPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <ShieldCheck size={15} />
              <span>Official Institutional Verification Portal</span>
            </div>
            <h1 className="hero-title">Your Documents. Our Responsibility.</h1>
            <p className="hero-subtitle">
              VerifyX provides universities, students, and employees with a transparent,
              tamper-evident workflow to submit, authenticate, and track official digital records
              with institutional accountability.
            </p>

            <div className="hero-cta-row">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/track" className="btn btn-outline btn-lg">
                <SearchCheck size={18} /> Track Document
              </Link>
            </div>

            <div className="hero-trust-strip">
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="var(--status-approved-text)" />
                <span>Role-Based Verification</span>
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="var(--status-approved-text)" />
                <span>Real-Time Status Timeline</span>
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={16} color="var(--status-approved-text)" />
                <span>Complete Audit Trail</span>
              </div>
            </div>
          </div>

          {/* Institutional Document Illustration */}
          <div className="hero-illustration-card">
            <div className="doc-seal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--navy-50)',
                    color: 'var(--navy-900)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileCheck size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--navy-900)' }}>
                    Official Academic Transcript
                  </div>
                  <div className="mono-text" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    ID: VX-2026-1041
                  </div>
                </div>
              </div>
              <span className="status-badge status-approved">
                <CheckCircle2 size={13} /> Approved
              </span>
            </div>

            <div className="doc-preview-lines">
              <div className="doc-line" style={{ width: '88%' }} />
              <div className="doc-line" style={{ width: '72%' }} />
              <div className="doc-line" style={{ width: '94%' }} />
              <div className="doc-line" style={{ width: '64%' }} />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '18px',
                fontSize: '0.82rem',
              }}
            >
              <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--bg-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Submitted</div>
                <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>2026-11-18</div>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--bg-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Verified On</div>
                <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>2026-11-20</div>
              </div>
            </div>

            <div className="doc-verify-stamp">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Stamp size={20} color="var(--gold-500)" />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>Registrar Seal Verified</div>
                  <div style={{ fontSize: '0.74rem', color: '#CBD5E1' }}>
                    Authenticated by Office of Records
                  </div>
                </div>
              </div>
              <ShieldCheck size={22} color="var(--gold-500)" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="landing-section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <div className="section-kicker">Streamlined Workflow</div>
            <h2 className="section-title">How VerifyX Works</h2>
            <p className="section-desc">
              A clear, three-step institutional process designed for zero ambiguity between
              applicants and verification officers.
            </p>
          </div>

          <div className="steps-grid">
            <div className="card step-card card-hover">
              <div className="step-number">01</div>
              <div className="service-icon-box">
                <UploadCloud size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--navy-900)', marginBottom: '8px' }}>
                Upload
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Students and employees submit PDF, JPG, or PNG documents with category metadata
                and receive a unique tracking ID immediately.
              </p>
            </div>

            <div className="card step-card card-hover">
              <div className="step-number">02</div>
              <div className="service-icon-box">
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--navy-900)', marginBottom: '8px' }}>
                Verify
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Authorized administrators inspect submitted files, cross-check institutional
                ledgers, and record approval or rejection remarks.
              </p>
            </div>

            <div className="card step-card card-hover">
              <div className="step-number">03</div>
              <div className="service-icon-box">
                <SearchCheck size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--navy-900)', marginBottom: '8px' }}>
                Track
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Monitor every stage from submission to completion on a transparent timeline with
                instant status notifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="landing-section landing-section-alt" id="services">
        <div className="container">
          <div className="section-header">
            <div className="section-kicker">Supported Records</div>
            <h2 className="section-title">Institutional Verification Services</h2>
            <p className="section-desc">
              Built to handle academic, administrative, and employment documentation under one
              unified portal.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="card card-padded card-hover">
                  <div className="service-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', color: 'var(--navy-900)', marginBottom: '8px' }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section className="landing-section" id="about">
        <div className="container security-grid">
          <div>
            <div className="section-kicker">Trust &amp; Governance</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Designed for Security, Clarity &amp; Institutional Reliability
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              VerifyX enforces clear separation between applicant submissions and administrative
              approval authority. Every status transition is logged with timestamps and officer
              remarks for complete accountability.
            </p>
            <Link to="/login" className="btn btn-primary">
              Access Portal <ArrowRight size={17} />
            </Link>
          </div>

          <div className="security-list">
            <div className="security-item">
              <Lock size={22} color="var(--navy-900)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ color: 'var(--navy-900)', marginBottom: '4px' }}>
                  Strict Role-Based Access
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Dedicated portals for Students, Employees, and Verification Administrators.
                </p>
              </div>
            </div>

            <div className="security-item">
              <FileCheck size={22} color="var(--navy-900)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ color: 'var(--navy-900)', marginBottom: '4px' }}>
                  Mandatory Rejection Remarks
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Admins must provide clear, actionable reasons before rejecting any document.
                </p>
              </div>
            </div>

            <div className="security-item">
              <ShieldCheck size={22} color="var(--navy-900)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ color: 'var(--navy-900)', marginBottom: '4px' }}>
                  Traceable Verification History
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Every upload, review assignment, approval, and rejection is preserved in the
                  verification audit log.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
