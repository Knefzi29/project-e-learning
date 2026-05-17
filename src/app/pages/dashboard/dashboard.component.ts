import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { User } from '../../models/user.model';
import { Course } from '../../models/course.model';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  totalCourses = 0;
  enrolledCourses = 0;
  teachingCourses = 0;
  recentCourses: Course[] = [];
  myEnrollments: Enrollment[] = [];

  constructor(
    private authService: AuthService,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService
  ) {}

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

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.totalCourses = this.courseService.getCourses().length;

    if (this.user) {
      if (this.user.role === 'student') {
        this.myEnrollments = this.enrollmentService.getUserEnrollments(this.user.id);
        this.enrolledCourses = this.myEnrollments.length;
        const courseIds = this.myEnrollments.map(e => e.courseId);
        this.recentCourses = this.courseService.getCourses().filter(c => courseIds.includes(c.id)).slice(0, 4);
      } else {
        const myCourses = this.courseService.getCoursesByTeacher(this.user.id);
        this.teachingCourses = myCourses.length;
        this.recentCourses = myCourses.slice(0, 4);
      }
    }
  }
}
