import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly COURSES_KEY = 'e-learning-courses';

  constructor() {}

  getCourses(): Course[] {
    return JSON.parse(localStorage.getItem(this.COURSES_KEY) || '[]').map((c: any) => ({
      ...c,
      createdAt: new Date(c.createdAt)
    }));
  }

  private saveCourses(courses: Course[]): void {
    localStorage.setItem(this.COURSES_KEY, JSON.stringify(courses));
  }

  getCourseById(id: string): Course | undefined {
    return this.getCourses().find(c => c.id === id);
  }

  addCourse(course: Course): void {
    const courses = this.getCourses();
    courses.push(course);
    this.saveCourses(courses);
  }

  updateCourse(updated: Course): void {
    const courses = this.getCourses();
    const index = courses.findIndex(c => c.id === updated.id);
    if (index !== -1) {
      courses[index] = updated;
      this.saveCourses(courses);
    }
  }

  deleteCourse(id: string): void {
    const courses = this.getCourses().filter(c => c.id !== id);
    this.saveCourses(courses);
  }

  getCoursesByTeacher(teacherId: string): Course[] {
    return this.getCourses().filter(c => c.teacherId === teacherId);
  }

  getCategories(): string[] {
    const courses = this.getCourses();
    return [...new Set(courses.map(c => c.category))];
  }
}
