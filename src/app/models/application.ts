export interface JobApplication {

  id: number;

  jobId: number;

  jobTitle: string;

  company: string;

  appliedDate: string;

  status: 'Applied' | 'Shortlisted' | 'Rejected';
}