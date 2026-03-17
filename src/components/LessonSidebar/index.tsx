"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CheckCircle2, Circle, Lock, PlayCircle, Clock } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  duration: string;
  isCompleted: boolean;
  isUnlocked: boolean;
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface LessonSidebarProps {
  courseId: string;
  sections: Section[];
}

export default function LessonSidebar({ courseId, sections }: LessonSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="w-80 bg-card border-r h-[calc(100vh-3.5rem)] overflow-y-auto hidden md:flex flex-col flex-shrink-0 shadow-sm">
      <div className="p-6 border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <h2 className="font-bold text-lg">Course Content</h2>
      </div>

      <div className="divide-y">
        {sections.map((section, idx) => (
          <div key={section.id} className="bg-muted/30">
            <div className="px-5 py-4 bg-muted/50 border-y mt-[-1px]">
              <span className="text-sm font-bold text-foreground">
                Section {idx + 1}: {section.title}
              </span>
            </div>
            
            <div className="flex flex-col">
              {section.lessons.map((lesson, lessonIdx) => {
                const isActive = pathname.includes(`/lesson/${lesson.id}`);
                
                return (
                  <Link 
                    key={lesson.id} 
                    href={lesson.isUnlocked ? `/course/${courseId}/lesson/${lesson.id}` : '#'}
                    className={`
                      px-5 py-4 flex items-start gap-3 transition-all border-l-4
                      ${isActive ? 'bg-primary/5 border-primary' : 'hover:bg-muted/50 border-transparent'}
                      ${!lesson.isUnlocked && 'opacity-60 cursor-not-allowed hover:bg-transparent'}
                    `}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {lesson.isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : lesson.isUnlocked ? (
                         isActive ? <PlayCircle className="w-5 h-5 text-primary" /> : <Circle className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <Lock className="w-5 h-5 text-muted-foreground/70" />
                      )}
                    </div>
                    <div>
                      <h4 className={`text-sm font-medium leading-tight ${isActive ? 'text-primary' : 'text-foreground/90'}`}>
                        {idx + 1}.{lessonIdx + 1} {lesson.title}
                      </h4>
                      <div className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.duration}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
