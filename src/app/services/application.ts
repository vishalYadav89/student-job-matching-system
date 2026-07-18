import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Job } from '../models/job';
import { JobApplication } from '../models/application';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private readonly storageKey = 'jobApplications';
  private readonly apiUrl = '/api';

  private applications: JobApplication[] = [];

  constructor(private http: HttpClient) {
    this.loadApplications();
    this.syncApplicationsFromBackend();
  }

  private loadApplications(): void {
    const storage = this.getStorage();

    if (!storage) {
      return;
    }

    const savedApplications = storage.getItem(this.storageKey);

    if (savedApplications) {
      try {
        this.applications = JSON.parse(savedApplications);
      } catch {
        this.applications = [];
      }
    }
  }

  private saveApplications(): void {
    const storage = this.getStorage();

    if (!storage) {
      return;
    }

    storage.setItem(this.storageKey, JSON.stringify(this.applications));
  }

  private getStorage(): Storage | null {
    return typeof window !== 'undefined' && window.localStorage
      ? window.localStorage
      : null;
  }

  private syncApplicationsFromBackend(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.http.get<JobApplication[]>(`${this.apiUrl}/applications`).subscribe({
      next: applications => {
        this.applications = applications;
        this.saveApplications();
      }
    });
  }

  applyForJob(job: Job): boolean {
    if (this.hasApplied(job.id)) {
      return false;
    }

    const application: JobApplication = {
      id: this.applications.length > 0 ? Math.max(...this.applications.map(item => item.id)) + 1 : 1,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      appliedDate: new Date().toLocaleDateString(),
      status: 'Applied'
    };

    this.applications.push(application);
    this.saveApplications();

    if (typeof window !== 'undefined') {
      this.http.post<JobApplication>(`${this.apiUrl}/applications`, { jobId: job.id }).subscribe({
        error: () => {
          // keep local state if backend is unavailable
        }
      });
    }

    return true;
  }

  hasApplied(jobId: number): boolean {
    return this.applications.some(
      application => application.jobId === jobId
    );
  }

  getApplications(): JobApplication[] {
    return [...this.applications];
  }

}