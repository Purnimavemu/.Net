import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Home } from './components/home/home';
import { StudentDetails } from './components/student-details/student-details';
import { Students } from './components/students/students';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home | Student Management' },
  { path: 'about', component: About, title: 'About | Student Management' },
  { path: 'students', component: Students, title: 'Students | Student Management' },
  { path: 'students/:id', component: StudentDetails, title: 'Student Details | Student Management' },
  { path: '**', redirectTo: 'home' },
];
