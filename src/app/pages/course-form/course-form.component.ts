import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent implements OnInit {
  isEditMode = false;
  courseId = '';
  title = '';
  description = '';
  category = '';
  price = 0;
  duration = '';
  level: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  imageUrl = '';
  error = '';
  loading = false;

  constructor(
    private courseService: CourseService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.courseId = id;
      const course = this.courseService.getCourseById(id);
      if (course) {
        this.title = course.title;
        this.description = course.description;
        this.category = course.category;
        this.price = course.price;
        this.duration = course.duration;
        this.level = course.level;
        this.imageUrl = course.imageUrl;
      }
    }
  }

  submit(): void {
    if (!this.title || !this.description || !this.category || !this.duration) {
      this.error = 'Please fill in all required fields';
      return;
    }

    this.loading = true;
    const user = this.authService.getCurrentUser();
    if (!user) return;

    if (this.isEditMode) {
      const course = this.courseService.getCourseById(this.courseId);
      if (course) {
        course.title = this.title;
        course.description = this.description;
        course.category = this.category;
        course.price = this.price;
        course.duration = this.duration;
        course.level = this.level;
        course.imageUrl = this.imageUrl;
        this.courseService.updateCourse(course);
      }
    } else {
      const newCourse: Course = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        title: this.title,
        description: this.description,
        category: this.category,
        price: this.price,
        duration: this.duration,
        level: this.level,
        imageUrl: this.imageUrl,
        teacherId: user.id,
        teacherName: user.name,
        createdAt: new Date()
      };
      this.courseService.addCourse(newCourse);
    }

    this.loading = false;
    this.router.navigate(['/dashboard']);
  }
}
