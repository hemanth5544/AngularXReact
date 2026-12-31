import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Step 1: import the component classes from their files
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  // Step 2: list them here so app.html is allowed to use their tags
  imports: [RouterOutlet, Header, Footer, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // protected (not private), because app.html needs to read it
  protected readonly title = signal('demo-project');
}
