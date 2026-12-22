import { Routes } from '@angular/router';
import { Episodes } from './components/episodes/episodes';
import { Home } from './components/home/home';
import { ShowDetails } from './components/show-details/show-details';
import { Shows } from './components/shows/shows';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home | TV Series Explorer' },
  { path: 'shows', component: Shows, title: 'TV Shows | TV Series Explorer' },
  { path: 'shows/:id', component: ShowDetails, title: 'Show Details | TV Series Explorer' },
  { path: 'shows/:id/episodes', component: Episodes, title: 'Episodes | TV Series Explorer' },
  { path: '**', redirectTo: 'home' },
];
