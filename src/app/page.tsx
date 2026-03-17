import Link from 'next/link';
import { BookOpen, PlayCircle, Trophy, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-indigo-50 to-white dark:from-zinc-950 dark:to-black">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-slate-900 dark:text-zinc-50">
                Master New Skills with <br className="hidden sm:inline" />
                <span className="text-indigo-600 dark:text-indigo-400">NextGen LMS</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-600 md:text-xl dark:text-zinc-400 mt-6">
                The modern platform for interactive learning. Access world-class courses, track your progress, and achieve your goals.
              </p>
            </div>
            <div className="space-x-4 pt-6">
              <Link
                href="/courses"
                className="inline-flex h-12 items-center justify-center rounded-md bg-indigo-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-700 disabled:pointer-events-none disabled:opacity-50"
              >
                Browse Courses
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-12 items-center justify-center rounded-md border border-slate-200 bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                Start Learning Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-zinc-950">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20">
                <PlayCircle className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold">Video First</h3>
              <p className="text-slate-500 dark:text-zinc-400">High-quality video lessons tailored for your learning pace.</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20">
                <BookOpen className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold">Structured Learning</h3>
              <p className="text-slate-500 dark:text-zinc-400">Carefully organized courses with clear progression paths.</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20">
                <Trophy className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold">Track Progress</h3>
              <p className="text-slate-500 dark:text-zinc-400">Watch your skills grow with detailed progress tracking.</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20">
                <Users className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold">Expert Instructors</h3>
              <p className="text-slate-500 dark:text-zinc-400">Learn from industry professionals with real-world experience.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
