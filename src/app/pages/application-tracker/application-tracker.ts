import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';

@Component({
  selector: 'app-application-tracker',
  imports: [CommonModule],
  templateUrl: './application-tracker.html',
  styleUrl: './application-tracker.css',
})
export class ApplicationTracker implements OnInit {

  applications: JobApplication[] = [];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.applications = this.applicationService.getApplications();
  }
}

