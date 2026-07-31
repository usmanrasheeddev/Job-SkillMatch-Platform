import { Routes, Route, Link } from 'react-router-dom';
import Admin from './Admin';
import Employer from './Employer';
import JobSeeker from './JobSeeker';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <h1>Job SkillMatch Platform</h1>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/admin">Admin</Link>
        <Link to="/employer">Employer</Link>
        <Link to="/jobseeker">Job Seeker</Link>
      </nav>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/employer" element={<Employer />} />
        <Route path="/jobseeker" element={<JobSeeker />} />
        <Route path="/" element={<p>Select a section</p>} />
      </Routes>
    </div>
  );
}
