import { Injectable } from '@angular/core';
import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private readonly ENROLLMENTS_KEY = 'e-learning-enrollments';

  constructor() {}

  getEnrollments(): Enrollment[] {
    return JSON.parse(localStorage.getItem(this.ENROLLMENTS_KEY) || '[]').map((e: any) => ({
      ...e,
      enrolledAt: new Date(e.enrolledAt)
    }));
  }

  private saveEnrollments(enrollments: Enrollment[]): void {
    localStorage.setItem(this.ENROLLMENTS_KEY, JSON.stringify(enrollments));
  }

  enroll(enrollment: Enrollment): void {
    const enrollments = this.getEnrollments();
    enrollments.push(enrollment);
    this.saveEnrollments(enrollments);
  }

  unenroll(id: string): void {
    const enrollments = this.getEnrollments().filter(e => e.id !== id);
    this.saveEnrollments(enrollments);
  }

  getUserEnrollments(userId: string): Enrollment[] {
    return this.getEnrollments().filter(e => e.userId === userId);
  }

  getCourseEnrollments(courseId: string): Enrollment[] {
    return this.getEnrollments().filter(e => e.courseId === courseId);
  }

  isEnrolled(userId: string, courseId: string): boolean {
    return this.getEnrollments().some(e => e.userId === userId && e.courseId === courseId);
  }

  updateProgress(id: string, progress: number): void {
    const enrollments = this.getEnrollments();
    const index = enrollments.findIndex(e => e.id === id);
    if (index !== -1) {
      enrollments[index].progress = progress;
      this.saveEnrollments(enrollments);
    }
  }

  getEnrollmentByUserAndCourse(userId: string, courseId: string): Enrollment | undefined {
    return this.getEnrollments().find(e => e.userId === userId && e.courseId === courseId);
  }
}
