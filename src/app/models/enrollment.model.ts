export interface Enrollment {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  enrolledAt: Date;
  progress: number;
}
