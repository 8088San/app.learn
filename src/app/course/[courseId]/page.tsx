import Link from "next/link";
import LessonSidebar from "@/components/LessonSidebar";
import { PlayCircle, Clock, BookOpen, UserCircle } from "lucide-react";

// Mock Data
const courseData = {
  id: "101",
  title: "Advanced React Patterns",
  description: "Learn how to build scalable React applications using modern patterns, hooks, and performance strategies. This comprehensive course covers advanced topics that will elevate your React skills to a senior level.",
  instructor: "Jane Doe",
  totalLessons: 5,
  totalDuration: "1h 22m",
  sections: [
    {
      id: "sec_1",
      title: "Introduction",
      lessons: [
        { id: "les_1", title: "Welcome to the Course", duration: "2:30", isCompleted: true, isUnlocked: true },
        { id: "les_2", title: "Prerequisites Setup", duration: "10:15", isCompleted: true, isUnlocked: true },
        { id: "les_3", title: "React Context Details", duration: "14:20", isCompleted: false, isUnlocked: true }
      ]
    },
    {
      id: "sec_2",
      title: "Performance",
      lessons: [
         { id: "les_4", title: "useMemo and useCallback", duration: "24:10", isCompleted: false, isUnlocked: false },
         { id: "les_5", title: "Code Splitting", duration: "18:00", isCompleted: false, isUnlocked: false }
      ]
    }
  ]
};

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  // In a real app we fetch with courseId
  const nextLessonId = courseData.sections[0].lessons.find(l => !l.isCompleted)?.id || courseData.sections[0].lessons[0].id;

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden bg-background">
      <LessonSidebar courseId={courseData.id} sections={courseData.sections} />
      
      <div className="flex-1 overflow-y-auto p-6 lg:p-10 animate-in fade-in duration-500">
        <div className="max-w-4xl mx-auto">
           {/* Course Header Banner */}
           <div className="mb-10 p-8 md:p-12 bg-card rounded-3xl border shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <BookOpen className="w-64 h-64 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                  Course Overview
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                  {courseData.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                  {courseData.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-6 text-sm mb-10">
                  <div className="flex items-center gap-2 text-foreground font-medium">
                     <UserCircle className="w-5 h-5 text-muted-foreground" />
                     <span>{courseData.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                     <BookOpen className="w-5 h-5" />
                     <span>{courseData.totalLessons} Lessons</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                     <Clock className="w-5 h-5" />
                     <span>{courseData.totalDuration}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                   <Link 
                     href={`/course/${courseData.id}/lesson/${nextLessonId}`}
                     className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow transition-colors hover:bg-primary/90 gap-2"
                   >
                     <PlayCircle className="w-5 h-5" />
                     Resume Learning
                   </Link>
                </div>
              </div>
           </div>
           
           {/* Curriculum Overview (Mobile/Tablet only, since sidebar is hidden) */}
           <div className="md:hidden">
             <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
             {/* We can render a mobile-friendly list here later */}
           </div>
        </div>
      </div>
    </div>
  );
}
