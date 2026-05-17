export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  teacherId: string;
  teacherName: string;
  price: number;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  createdAt: Date;
}
