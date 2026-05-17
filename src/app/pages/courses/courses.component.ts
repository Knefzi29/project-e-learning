import { Component, OnInit } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  searchTerm = '';
  selectedCategory = '';
  categories: string[] = [];
  selectedLevel = '';
  user: User | null = null;
  enrolledIds: Set<string> = new Set();

  constructor(
    private courseService: CourseService,
    private authService: AuthService,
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
    this.courses = this.courseService.getCourses();
    this.filteredCourses = [...this.courses];
    this.categories = this.courseService.getCategories();
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      const enrollments = this.enrollmentService.getUserEnrollments(this.user.id);
      this.enrolledIds = new Set(enrollments.map(e => e.courseId));
    }
  }

  filter(): void {
    this.filteredCourses = this.courses.filter(c => {
      const matchesSearch = !this.searchTerm || c.title.toLowerCase().includes(this.searchTerm.toLowerCase()) || c.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || c.category === this.selectedCategory;
      const matchesLevel = !this.selectedLevel || c.level === this.selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedLevel = '';
    this.filteredCourses = [...this.courses];
  }

  toggleEnroll(course: Course): void {
    if (!this.user) return;
    if (this.enrolledIds.has(course.id)) {
      const enrollment = this.enrollmentService.getEnrollmentByUserAndCourse(this.user.id, course.id);
      if (enrollment) {
        this.enrollmentService.unenroll(enrollment.id);
        this.enrolledIds.delete(course.id);
      }
    } else {
      this.enrollmentService.enroll({
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        userId: this.user.id,
        userName: this.user.name,
        courseId: course.id,
        courseTitle: course.title,
        enrolledAt: new Date(),
        progress: 0
      });
      this.enrolledIds.add(course.id);
    }
  }
}
