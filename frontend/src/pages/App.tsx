import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import Admin from './Admin';
import Employer from './Employer';
import JobSeeker from './JobSeeker';

export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="app-container">
      <Header />

      {isHomePage && (
        <main>
          <section className="hero">
            <div className="hero-badge">
              <span>⚡</span> Powered by Intelligent Skill Matching
            </div>
            <h1 className="hero-title">
              Connecting Top Talent with <span>Ideal Employers</span>
            </h1>
            <p className="hero-subtitle">
              An enterprise-grade monorepo platform designed to streamline hiring by dynamically bridging the gap between talent skills and employer requirements.
            </p>
          </section>

          <section className="roles-grid">
            <Link to="/jobseeker" className="role-card jobseeker">
              <div className="role-icon">👨‍💻</div>
              <h2 className="role-title">
                Job Seeker Portal <span>→</span>
              </h2>
              <p className="role-desc">
                Build your professional profile, match skills against open roles, and track applications live.
              </p>
              <ul className="role-features-list">
                <li>Smart skill-based job matching</li>
                <li>Interactive candidate profile & resume</li>
                <li>Real-time application status updates</li>
              </ul>
            </Link>

            <Link to="/employer" className="role-card employer">
              <div className="role-icon">🏢</div>
              <h2 className="role-title">
                Employer Hub <span>→</span>
              </h2>
              <p className="role-desc">
                Post detailed job requisitions with required skills, shortlist talent, and manage interviews.
              </p>
              <ul className="role-features-list">
                <li>Skill-tagged job requisitions</li>
                <li>Candidate shortlisting & scoring</li>
                <li>Multi-stage recruitment pipelines</li>
              </ul>
            </Link>

            <Link to="/admin" className="role-card admin">
              <div className="role-icon">🛡️</div>
              <h2 className="role-title">
                Admin Portal <span>→</span>
              </h2>
              <p className="role-desc">
                Govern platform activities, verify corporate employers, and standardize skill taxonomies.
              </p>
              <ul className="role-features-list">
                <li>Employer company verification</li>
                <li>User management & audit logs</li>
                <li>Platform analytics & system health</li>
              </ul>
            </Link>
          </section>
        </main>
      )}

      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/employer" element={<Employer />} />
        <Route path="/jobseeker" element={<JobSeeker />} />
      </Routes>

      <footer className="footer">
        <p>
          Job SkillMatch Platform &copy; {new Date().getFullYear()} &bull; Built with <span>React 18, Vite &amp; TypeScript</span>
        </p>
      </footer>
    </div>
  );
}
