"use client";

import { getStudyPath } from "@/lib/actions";
import { useEffect, useState } from "react";
import type { PersonalizedStudyPathOutput } from "@/ai/flows/personalized-study-path";
import { TaskCard } from "./task-card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PartyPopper } from "lucide-react";

export type Task = PersonalizedStudyPathOutput["studyPath"][0] & { completed: boolean };

export function StudyPathClient() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudyPath() {
      try {
        const studyPath = await getStudyPath();
        setTasks(studyPath.map(task => ({...task, completed: false})));
      } catch (error) {
        console.error("Failed to fetch study path", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStudyPath();
  }, []);

  const handleComplete = (completedTaskTopic: string) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.topic === completedTaskTopic ? { ...task, completed: true } : task
      )
    );
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-48 w-full" />)}
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
        <Alert>
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Could not load the study path. Please try again later.</AlertDescription>
        </Alert>
    )
  }

  const allTasksCompleted = progress === 100;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold tracking-tight">Your Quest</h2>
            <span className="font-bold text-primary">{completedTasks} / {totalTasks} Completed</span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      {allTasksCompleted && (
          <Alert className="bg-green-100 border-green-500 text-green-900 dark:bg-green-900/50 dark:border-green-700 dark:text-green-300">
            <PartyPopper className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertTitle className="font-bold">Congratulations!</AlertTitle>
            <AlertDescription>
              You have completed all tasks in your study path. You are a true BlockChain Master!
            </AlertDescription>
          </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task, index) => {
          const isLocked = index > 0 && !tasks[index - 1].completed;
          return (
            <TaskCard 
              key={task.topic} 
              task={task} 
              isLocked={isLocked}
              onComplete={handleComplete}
            />
          );
        })}
      </div>
    </div>
  );
}
