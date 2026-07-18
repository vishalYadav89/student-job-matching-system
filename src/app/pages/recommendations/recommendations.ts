import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudentService } from '../../services/student';
import { JobService } from '../../services/job';
import { MatchingService } from '../../services/matching';

import { Job } from '../../models/job';
import { Student } from '../../models/student';
import { MatchResult } from '../../models/match-result';

@Component({
  selector: 'app-recommendations',
  imports: [CommonModule],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.css',
})
export class Recommendations implements OnInit {

  student!: Student;
  jobs: Job[] = [];
  recommendedJobs: Array<{ job: Job; result: MatchResult }> = [];

  constructor(
    private studentService: StudentService,
    private jobService: JobService,
    private matchingService: MatchingService
  ) {}

  ngOnInit(): void {
    const student = this.studentService.getStudent();

    if (!student) {
      if (typeof window !== 'undefined' && typeof window.alert === 'function') {
        window.alert('Please create your profile first.');
      }
      return;
    }

    this.student = student;
    this.jobs = this.jobService.getJobs();

    this.recommendedJobs = this.jobs
      .map(job => ({ job, result: this.matchingService.calculateMatch(student, job) }))
      .sort((a, b) => b.result.score - a.result.score);
  }

  getMatchResult(job: Job) {
    return this.matchingService.calculateMatch(this.student, job);
  }
}

