import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatchingService } from '../../services/matching';
import { StudentService } from '../../services/student';
import { JobService } from '../../services/job';
import { ApplicationService } from '../../services/application';

import { Student } from '../../models/student';
import { Job } from '../../models/job';

@Component({
  selector: 'app-jobs',

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class Jobs implements OnInit {

  student!: Student;

  jobs: Job[] = [];

  filteredJobs: Job[] = [];

  selectedRole = '';
  selectedLocation = '';
  selectedMode = '';
  selectedSponsorship = '';
  selectedSort = '';

  constructor(
    private matchingService: MatchingService,
    private studentService: StudentService,
    private jobService: JobService,
    private applicationService: ApplicationService
  ) {}

  ngOnInit() {

    const student = this.studentService.getStudent();

    if (!student) {
      if (typeof window !== 'undefined' && typeof window.alert === 'function') {
        window.alert('Please create your profile first.');
      }
      return;
    }

    this.student = student;

    this.jobs = this.jobService.getJobs();

    this.filteredJobs = [...this.jobs];
  }

  getMatchResult(job: Job) {
    return this.matchingService.calculateMatch(
      this.student,
      job
    );
  }

  getMatchTooltip(job: Job): string {
    return this.getMatchResult(job).reasons.join(' · ');
  }

  applyFilters() {

    this.filteredJobs = this.jobs.filter(job => {

      const roleMatches =
        this.selectedRole === '' ||
        job.title
          .toLowerCase()
          .includes(this.selectedRole.toLowerCase());

      const locationMatches =
        this.selectedLocation === '' ||
        job.location === this.selectedLocation;

      const modeMatches =
        this.selectedMode === '' ||
        job.mode === this.selectedMode;

      const sponsorshipMatches =
        this.selectedSponsorship === '' ||
        (this.selectedSponsorship === 'Yes' && job.sponsorship) ||
        (this.selectedSponsorship === 'No' && !job.sponsorship);

      return (
        roleMatches &&
        locationMatches &&
        modeMatches &&
        sponsorshipMatches
      );

    });

    if (this.selectedSort) {
      this.sortJobs();
    }
  }

  applyToJob(job: Job): void {
    const applied = this.applicationService.applyForJob(job);

    if (applied) {
      alert('Application submitted successfully.');
    } else {
      alert('You have already applied to this job.');
    }
  }

  hasApplied(jobId: number): boolean {
    return this.applicationService.hasApplied(jobId);
  }

  sortJobs(): void {

    if (this.selectedSort === 'high-to-low') {
      this.filteredJobs.sort((jobA, jobB) => {
        const scoreA = this.getMatchResult(jobA).score;
        const scoreB = this.getMatchResult(jobB).score;
        return scoreB - scoreA;
      });
    } else if (this.selectedSort === 'low-to-high') {
      this.filteredJobs.sort((jobA, jobB) => {
        const scoreA = this.getMatchResult(jobA).score;
        const scoreB = this.getMatchResult(jobB).score;
        return scoreA - scoreB;
      });
    }
  }

  resetFilters() {

    this.selectedRole = '';
    this.selectedLocation = '';
    this.selectedMode = '';
    this.selectedSponsorship = '';
    this.selectedSort = '';

    this.filteredJobs = [...this.jobs];
  }

}