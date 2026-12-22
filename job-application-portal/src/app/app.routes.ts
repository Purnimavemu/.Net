import { Routes } from '@angular/router';
import { ApplicationDetails } from './components/application-details/application-details';
import { ApplicationList } from './components/application-list/application-list';
import { Home } from './components/home/home';
import { JobApplicationForm } from './components/job-application-form/job-application-form';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home | Job Application Portal' },
  { path: 'apply', component: JobApplicationForm, title: 'Apply Now | Job Application Portal' },
  { path: 'applications', component: ApplicationList, title: 'Applications | Job Application Portal' },
  {
    path: 'applications/:id',
    component: ApplicationDetails,
    title: 'Application Details | Job Application Portal',
  },
  { path: '**', redirectTo: 'home' },
];
