import React from 'react';

export default function Admin() {
  return (
    <div className="section-card">
      <div className="section-header">
        <div className="section-title-group">
          <span className="section-icon">🛡️</span>
          <div>
            <h2 className="section-title">Admin Management Portal</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              System administration, verification pipelines, and platform governance.
            </p>
          </div>
        </div>
        <span className="badge badge-purple">System Admin</span>
      </div>

      <div className="features-grid">
        <div className="feature-box">
          <h3 className="feature-box-title">👥 User Management</h3>
          <p className="feature-box-desc">
            Monitor, activate, or suspend Job Seeker and Employer accounts with full audit logs.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">🏢 Employer Verification</h3>
          <p className="feature-box-desc">
            Review corporate credentials, tax compliance, and approve newly registered enterprise accounts.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">🏷️ Skill & Category Control</h3>
          <p className="feature-box-desc">
            Standardize industry skills taxonomy, job roles, and automated matching criteria.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">📊 System Analytics</h3>
          <p className="feature-box-desc">
            Track real-time platform metrics, hiring success rates, and active matching performance.
          </p>
        </div>
      </div>
    </div>
  );
}
