import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Job } from '../models/job';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private readonly storageKey = 'jobPostings';
  private readonly apiUrl = '/api';

  private jobs: Job[] = [];

  constructor(private http: HttpClient) {
    this.jobs = this.loadJobsFromStorage();
    this.syncJobsFromBackend();
  }

  getJobs(): Job[] {
    return [...this.jobs];
  }

  setJobs(jobs: Job[]): void {
    this.jobs = [...jobs];
    this.saveJobsToStorage();
  }

  addJob(job: Job): void {
    this.jobs = [...this.jobs, job];
    this.saveJobsToStorage();

    if (typeof window !== 'undefined') {
      this.http.post<Job>(`${this.apiUrl}/jobs`, job).subscribe({
        next: () => {
          this.syncJobsFromBackend();
        },
        error: () => {
          // keep local state if backend is unavailable
        }
      });
    }
  }

  private syncJobsFromBackend(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.http.get<Job[]>(`${this.apiUrl}/jobs`).subscribe({
      next: jobs => {
        this.jobs = jobs;
        this.saveJobsToStorage();
      }
    });
  }

  private loadJobsFromStorage(): Job[] {
    const storage = this.getStorage();

    if (!storage) {
      return this.getDefaultJobs();
    }

    const savedJobs = storage.getItem(this.storageKey);

    if (!savedJobs) {
      return this.getDefaultJobs();
    }

    try {
      return JSON.parse(savedJobs) as Job[];
    } catch {
      return this.getDefaultJobs();
    }
  }

  private saveJobsToStorage(): void {
    const storage = this.getStorage();

    if (!storage) {
      return;
    }

    storage.setItem(this.storageKey, JSON.stringify(this.jobs));
  }

  private getDefaultJobs(): Job[] {
    return [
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
  }

  private getStorage(): Storage | null {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
      ? window.localStorage
      : null;
  }
}
