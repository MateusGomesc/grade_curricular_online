import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Enfermagem } from './pages/enfermagem/enfermagem';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Enfermagem],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('grade_curricular');
}
