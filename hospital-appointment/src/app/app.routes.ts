import { Routes } from '@angular/router';
import { Appointments } from './components/appointments/appointments';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home | CareBridge Hospital' },
  { path: 'appointments', component: Appointments, title: 'Appointments | CareBridge Hospital' },
  { path: '**', redirectTo: 'home' },
];
