"use client";

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Lock, ArrowRight } from 'lucide-react';
import { lessonsByModule } from '@/lib/lessons-data';
import { Progress } from '@/components/ui/progress';

export default function LearningPathPage() {
  // Mock user progress. In a real app, this would come from a database.
  const userProgress = {
    completedLessons: ['causes-1', 'causes-2', 'impacts-1'],
  };

  const modules = Object.keys(lessonsByModule);

  const getModuleProgress = (moduleId: string) => {
    const moduleLessons = lessonsByModule[moduleId as keyof typeof lessonsByModule];
    const completedInModule = moduleLessons.filter(lesson => userProgress.completedLessons.includes(lesson.id));
    return (completedInModule.length / moduleLessons.length) * 100;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Your Learning Path</h1>
        <p className="text-muted-foreground">Explore the modules to learn about climate change.</p>
      </div>

      <div className="space-y-12">
        {modules.map((moduleId, index) => {
          const moduleLessons = lessonsByModule[moduleId as keyof typeof lessonsByModule];
          const isUnlocked = index === 0 || getModuleProgress(modules[index - 1]) === 100;
          const progress = getModuleProgress(moduleId);

          return (
            <Card key={moduleId} className={!isUnlocked ? 'bg-card/50' : ''}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                       {moduleLessons[0].module}
                       {!isUnlocked && <Lock className="h-5 w-5 text-muted-foreground" />}
                    </CardTitle>
                    <CardDescription>
                      {progress === 100 ? 'Module completed!' : `${Math.round(progress)}% complete`}
                    </CardDescription>
                  </div>
                   <Button asChild variant="ghost" disabled={!isUnlocked}>
                        <Link href={`/dashboard/learn/lesson/${moduleLessons[0].id}`}>
                            {progress > 0 && progress < 100 ? 'Continue' : 'Start Module'}
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
                 <Progress value={progress} className="w-full mt-2" />
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {moduleLessons.map((lesson) => {
                  const isCompleted = userProgress.completedLessons.includes(lesson.id);
                  return (
                    <Link key={lesson.id} href={isUnlocked ? `/dashboard/learn/lesson/${lesson.id}` : '#'} className={!isUnlocked ? 'pointer-events-none' : ''}>
                      <div className="p-4 rounded-lg border h-full flex items-center gap-4 transition-all hover:bg-accent/50 hover:border-primary/50">
                        <div className={`p-2 rounded-full ${isCompleted ? 'bg-green-500 text-white' : 'bg-primary/20 text-primary'}`}>
                           <CheckCircle className={`h-6 w-6 ${!isCompleted && 'opacity-0'}`} />
                        </div>
                        <div className="flex-grow">
                          <p className={`font-semibold ${!isUnlocked ? 'text-muted-foreground' : ''}`}>{lesson.title}</p>
                          <p className={`text-sm text-muted-foreground`}>{lesson.description}</p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
