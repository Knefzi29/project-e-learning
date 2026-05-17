import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.scss']
})
export class CourseDetailComponent implements OnInit {
  course: Course | undefined;
  user: User | null = null;
  isEnrolled = false;
  enrollmentId = '';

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

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.user = this.authService.getCurrentUser();
    if (id) {
      this.course = this.courseService.getCourseById(id);
      if (this.course && this.user) {
        this.isEnrolled = this.enrollmentService.isEnrolled(this.user.id, this.course.id);
        const enrollment = this.enrollmentService.getEnrollmentByUserAndCourse(this.user.id, this.course.id);
        if (enrollment) this.enrollmentId = enrollment.id;
      }
    }
  }

  enroll(): void {
    if (!this.user || !this.course) return;
    this.enrollmentService.enroll({
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      userId: this.user.id,
      userName: this.user.name,
      courseId: this.course.id,
      courseTitle: this.course.title,
      enrolledAt: new Date(),
      progress: 0
    });
    this.isEnrolled = true;
  }

  unenroll(): void {
    if (this.enrollmentId) {
      this.enrollmentService.unenroll(this.enrollmentId);
      this.isEnrolled = false;
      this.enrollmentId = '';
    }
  }

  deleteCourse(): void {
    if (this.course && confirm('Delete this course permanently?')) {
      this.courseService.deleteCourse(this.course.id);
      this.router.navigate(['/dashboard']);
    }
  }
}
