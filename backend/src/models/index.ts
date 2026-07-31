export enum UserRole {
  ADMIN = 'ADMIN',
  EMPLOYER = 'EMPLOYER',
  JOB_SEEKER = 'JOB_SEEKER',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobPost {
  id: string;
  employerId: string;
  title: string;
  description: string;
  location: string;
  requiredSkills: string[];
  salaryRange?: string;
  status: 'active' | 'closed' | 'draft';
  createdAt: Date;
}

export interface Application {
  id: string;
  jobId: string;
  seekerId: string;
  resumeUrl?: string;
  status: 'submitted' | 'shortlisted' | 'rejected' | 'interview_scheduled';
  appliedAt: Date;
}
