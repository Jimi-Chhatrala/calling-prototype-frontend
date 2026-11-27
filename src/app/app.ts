import { Component, signal } from '@angular/core';
import { DashboardComp } from './features/dashboard-comp/dashboard-comp';

@Component({
  imports: [DashboardComp],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('calling-frontend');
}
