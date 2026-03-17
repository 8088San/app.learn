import Link from 'next/link';
import { PlayCircle } from 'lucide-react';

interface CourseCardProps {
  id: string | number;
  title: string;
  description: string;
  thumbnail: string;
  progress?: number;
}

export default function CourseCard({ id, title, description, thumbnail, progress }: CourseCardProps) {
  return (
    <Link href={`/course/${id}`}>
      <div className="group flex flex-col h-full bg-card rounded-xl border object-contain shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        <div className="aspect-video w-full bg-muted relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={thumbnail} 
            alt={title} 
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <PlayCircle className="w-12 h-12 text-white/90 drop-shadow-md" />
          </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">{title}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-grow">{description}</p>
          
          {progress !== undefined && (
            <div className="mt-auto pt-4 border-t">
              <div className="flex justify-between items-center text-xs font-semibold mb-2">
                <span className="text-muted-foreground uppercase tracking-wider">Progress</span>
                <span className="text-indigo-600">{progress}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
