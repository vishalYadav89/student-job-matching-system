import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { StudentProfile } from './pages/student-profile/student-profile';
import { Jobs } from './pages/jobs/jobs';
import { Recommendations } from './pages/recommendations/recommendations';
import { ApplicationTracker } from './pages/application-tracker/application-tracker';
import { Recruiter } from './pages/recruiter/recruiter';
import { Login } from './pages/login/login';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'profile',
    component: StudentProfile
  },

  {
    path: 'jobs',
    component: Jobs
  },

  {
    path: 'recommendations',
    component: Recommendations
  },

  {
    path: 'applications',
    component: ApplicationTracker
  },

  {
    path: 'recruiter',
    component: Recruiter
  },

  {
    path: 'login',
    component: Login
  }

];