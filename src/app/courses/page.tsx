import CourseCard from '@/components/CourseCard';
import { BookOpen } from 'lucide-react';

// Temporary mock data until Backend is connected
const MOCK_COURSES = [
  {
    id: '101',
    title: 'Advanced React patterns',
    description: 'Learn how to build scalable React applications using modern patterns, hooks, and performance strategies.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop',
    progress: 45
  },
  {
    id: '102',
    title: 'Node.js Microservices',
    description: 'Master backend architecture by building robust microservices using Node.js, Express, and Docker containers.',
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2688&auto=format&fit=crop',
    progress: 0
  },
  {
    id: '103',
    title: 'PostgreSQL Deep Dive',
    description: 'Understand advanced SQL queries, optimization techniques, indexing, and connection pooling.',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=2572&auto=format&fit=crop'
  }
];

export default function CoursesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
            <BookOpen className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Your Learning Path</h1>
            <p className="text-muted-foreground mt-1">Continue where you left off or start something new.</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_COURSES.map(course => (
          <CourseCard 
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            thumbnail={course.thumbnail}
            progress={course.progress}
          />
        ))}
      </div>
    </div>
  );
}
