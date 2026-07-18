import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { JobService } from '../../services/job';
import { Job } from '../../models/job';

@Component({
  selector: 'app-recruiter',
  imports: [CommonModule, FormsModule],
  templateUrl: './recruiter.html',
  styleUrl: './recruiter.css',
})
export class Recruiter {
  jobs: Job[] = [];

  title = '';
  company = '';
  location = '';
  mode = 'Remote';
  cgpa = 6;
  sponsorship = false;
  skillsText = '';

  constructor(private jobService: JobService) {
    this.jobs = this.jobService.getJobs();
  }

  addJob(): void {
    if (!this.title || !this.company || !this.location) {
      return;
    }

    const nextId = this.jobs.length > 0
      ? Math.max(...this.jobs.map(job => job.id)) + 1
      : 1;

    const newJob: Job = {
      id: nextId,
      title: this.title,
      company: this.company,
      location: this.location,
      mode: this.mode,
      cgpa: this.cgpa,
      sponsorship: this.sponsorship,
      skills: this.skillsText
        .split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0),
    };

    this.jobs.push(newJob);
    this.jobService.addJob(newJob);

    this.title = '';
    this.company = '';
    this.location = '';
    this.mode = 'Remote';
    this.cgpa = 6;
    this.sponsorship = false;
    this.skillsText = '';
  }
}
