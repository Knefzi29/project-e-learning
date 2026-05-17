import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  getGradient(course: any): string {
    const gradients = [
      '#6366f1, #7c3aed',
      '#3b82f6, #06b6d4',
      '#10b981, #059669',
      '#f59e0b, #f97316',
      '#ec4899, #f43f5e',
      '#8b5cf6, #6366f1'
    ];
    const hash = course.id?.length ? course.id.charCodeAt(0) % gradients.length : 0;
    return gradients[hash];
  }
}
