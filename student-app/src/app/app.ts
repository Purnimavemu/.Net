import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Footer} from './footer/footer';
import { Home } from './home/home';


@Component({
  imports: [Header,Home,Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('student-app');
}
