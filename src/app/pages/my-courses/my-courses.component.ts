import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { CourseService } from '../../services/course.service';
import { Enrollment } from '../../models/enrollment.model';
import { Course } from '../../models/course.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-my-courses',
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.scss']
})
export class MyCoursesComponent implements OnInit {
  user: User | null = null;
  enrollments: Enrollment[] = [];
  courses: Course[] = [];

  constructor(
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.enrollments = this.enrollmentService.getUserEnrollments(this.user.id);
      this.courses = this.courseService.getCourses();
    }
  }

  getCourse(courseId: string): Course | undefined {
    return this.courses.find(c => c.id === courseId);
  }

  unenroll(enrollmentId: string): void {
    if (confirm('Unenroll from this course?')) {
      this.enrollmentService.unenroll(enrollmentId);
      this.enrollments = this.enrollments.filter(e => e.id !== enrollmentId);
    }
  }
}
