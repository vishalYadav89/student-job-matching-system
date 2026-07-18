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

export interface JobApplication {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'Shortlisted' | 'Rejected';
}

export const jobs: Job[] = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TCS',
    location: 'Pune',
    mode: 'Hybrid',
    cgpa: 7.5,
    sponsorship: false,
    skills: ['Angular', 'HTML', 'CSS']
  },
  {
    id: 2,
    title: 'Backend Developer',
    company: 'Infosys',
    location: 'Bangalore',
    mode: 'Onsite',
    cgpa: 8,
    sponsorship: true,
    skills: ['Java', 'Spring Boot', 'MySQL']
  },
  {
    id: 3,
    title: 'Full Stack Developer',
    company: 'Google',
    location: 'Remote',
    mode: 'Remote',
    cgpa: 8.5,
    sponsorship: true,
    skills: ['Angular', 'Java', 'Spring Boot']
  }
];

export const students: Student[] = [];
export const applications: JobApplication[] = [];
