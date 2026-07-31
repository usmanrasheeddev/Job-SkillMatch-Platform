import React from 'react';

export default function Employer() {
  return (
    <div className="section-card">
      <div className="section-header">
        <div className="section-title-group">
          <span className="section-icon">🏢</span>
          <div>
            <h2 className="section-title">Employer Workspace</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Publish job requisitions, track applications, and hire top talent.
            </p>
          </div>
        </div>
        <span className="badge badge-blue">Recruiter Hub</span>
      </div>

      <div className="features-grid">
        <div className="feature-box">
          <h3 className="feature-box-title">📝 Skill-Based Job Postings</h3>
          <p className="feature-box-desc">
            Define mandatory skill tags, salary ranges, location requirements, and role expectations.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">🎯 Applicant Matching Engine</h3>
          <p className="feature-box-desc">
            Instantly view applicant skill match percentage scores and filter qualified candidates.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">⭐ Shortlist & Pipeline</h3>
          <p className="feature-box-desc">
            Organize applicants through custom recruitment stages from screening to final offer.
          </p>
        </div>

        <div className="feature-box">
          <h3 className="feature-box-title">📅 Interview Scheduler</h3>
          <p className="feature-box-desc">
            Coordinate interview slots, send automated calendar invites, and record interviewer feedback.
          </p>
        </div>
      </div>
    </div>
  );
}
