"use client";

import { useState } from 'react';
import LessonSidebar from '@/components/LessonSidebar';
import VideoPlayer from '@/components/VideoPlayer';
import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';

// Mock Data shared
const courseData = {
  id: "101",
  title: "Advanced React Patterns",
  sections: [
    {
      id: "sec_1",
      title: "Introduction",
      lessons: [
        { id: "les_1", title: "Welcome to the Course", duration: "2:30", isCompleted: true, isUnlocked: true, youtube_url: "dpw9EHDh2bM" },
        { id: "les_2", title: "Prerequisites Setup", duration: "10:15", isCompleted: true, isUnlocked: true, youtube_url: "w7ejDZ8SWv8" },
        { id: "les_3", title: "React Context Details", duration: "14:20", isCompleted: false, isUnlocked: true, youtube_url: "35lXWvCuM8o" }
      ]
    }
  ]
};

export default function LessonPlayerPage({ params }: { params: { courseId: string, lessonId: string } }) {
  // Hardcoded for demo to find the current lesson
  const currentSection = courseData.sections[0];
  const currentLesson = currentSection.lessons.find(l => l.id === params.lessonId) || currentSection.lessons[0];

  const [isCompleted, setIsCompleted] = useState(currentLesson.isCompleted);

  const handleComplete = () => {
    // API Call to /api/progress/complete goes here
    setIsCompleted(true);
    alert('Lesson marked as complete! Next lesson unlocked (mock).');
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden bg-background">
      <LessonSidebar courseId={params.courseId} sections={courseData.sections} />
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 animate-in fade-in duration-500">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center text-sm text-muted-foreground mb-2">
                 <span>{courseData.title}</span>
                 <ChevronRight className="w-4 h-4 mx-1" />
                 <span>{currentSection.title}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">{currentLesson.title}</h1>
            </div>
            
            <button 
              onClick={handleComplete}
              disabled={isCompleted}
              className={`inline-flex h-10 items-center justify-center rounded-md px-6 text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 gap-2 ${
                isCompleted 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                : 'bg-primary text-primary-foreground shadow hover:bg-primary/90'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </>
              ) : 'Mark as Complete'}
            </button>
          </div>
          
          <VideoPlayer 
            videoId={currentLesson.youtube_url} 
            onEnded={() => setIsCompleted(true)} 
          />
          
          <div className="p-6 bg-card rounded-xl border shadow-sm">
            <div className="flex items-center gap-3 mb-4 border-b pb-4">
               <div className="p-2 bg-primary/10 rounded-lg text-primary">
                 <FileText className="w-5 h-5" />
               </div>
               <h3 className="text-xl font-bold">Lesson Resources</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Review the concepts covered in this exact standard YouTube delivery player. For this lesson, make sure you have your development environment setup according to the video instructions. If you face any issues, drop a comment in the community forum.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
