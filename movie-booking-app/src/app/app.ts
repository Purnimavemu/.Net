import { Component } from '@angular/core';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Movies } from './components/movies/movies';

@Component({
  selector: 'app-root',
  imports: [Header, Movies, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
