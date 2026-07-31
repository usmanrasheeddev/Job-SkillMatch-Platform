import React from 'react';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Job SkillMatch Platform' }) => {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#1e293b', color: '#fff', marginBottom: '1rem' }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>{title}</h1>
    </header>
  );
};
