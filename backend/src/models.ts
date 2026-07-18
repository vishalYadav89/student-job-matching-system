export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  currentYear: number;
  cgpa: number;
  skills: string[];
  preferredRole: string;
  preferredLocation: string;
  workMode: string;
  workAuthorization: string;
  resumeName?: string;
  resumeSize?: number;
  resumeType?: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  mode: string;
  skills: string[];
  cgpa: number;
  sponsorship: boolean;
}

export interface JobApplication {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'Shortlisted' | 'Rejected';
}
