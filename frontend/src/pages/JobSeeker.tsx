import React from 'react';

export default function JobSeeker() {
  return (
    <div className="section-card">
      <div className="section-header">
        <div className="section-title-group">
          <span className="section-icon">👨‍💻</span>
          <div>
            <h2 className="section-title">Job Seeker Portal</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Build your profile, discover matched opportunities, and track applications.
            </p>
          </div>
        </div>
        <span className="badge badge-emerald">Talent Portal</span>
      </div>

      <div className="features-grid">
        <div className="feature-box">
          <h3 className="feature-box-title">👤 Interactive Profile</h3>
          <p className="feature-box-desc">
            Highlight core competencies, verified skill certificates, and upload your latest resume.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">🔍 Smart Skill Search</h3>
          <p className="feature-box-desc">
            Find jobs curated specifically for your skill set, remote preferences, and target compensation.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">🚀 1-Click Applications</h3>
          <p className="feature-box-desc">
            Submit tailored applications directly to hiring managers with custom cover notes.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">📈 Live Status Tracking</h3>
          <p className="feature-box-desc">
            Get real-time updates when employers view your resume, shortlist your profile, or invite you to interview.
          </p>
        </div>
      </div>
    </div>
  );
}
