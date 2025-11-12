"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Lock, Play } from "lucide-react";
import type { Task } from "./study-path-client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { checkAnswerForPlagiarism } from "@/lib/actions";

interface TaskCardProps {
  task: Task;
  isLocked: boolean;
  onComplete: (taskId: string) requiresCheatingCheck?: boolean) => void;
}

const FormSchema = z.object({
  answer: z.string().min(50, {
    message: "Your answer must be at least 50 characters.",
  }),
});

const requiresSubmission = (description: string) => {
    return description.toLowerCase().includes("write") || description.toLowerCase().includes("explain") || description.toLowerCase().includes("research");
}

export function TaskCard({ task, isLocked, onComplete }: TaskCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { answer: "" },
  });

  const handleComplete = () => {
    onComplete(task.topic);
  };
  
  async function onSubmit(data: z.infer<typeof FormSchema>) {
    const plagiarismResult = await checkAnswerForPlagiarism({
        studentAnswer: data.answer,
        topic: task.topic,
        courseName: "Cryptocurrency and Blockchain Technologies"
    });

    if (plagiarismResult.isPlagiarized) {
        toast({
            variant: "destructive",
            title: "Plagiarism Detected",
            description: `Similarity Score: ${(plagiarismResult.similarityScore * 100).toFixed(2)}%. Please submit original work.`,
        });
    } else {
        toast({
            title: "Submission Successful!",
            description: "Great job on the original work!",
        });
        onComplete(task.topic, true);
        setIsOpen(false);
    }
  }
  
  const isSubmissionTask = requiresSubmission(task.description);

  const renderFooter = () => {
    if (task.completed) {
      return (
        <Button variant="ghost" className="text-green-500" disabled>
          <Check className="mr-2" /> Completed
        </Button>
      );
    }
    if (isLocked) {
      return (
        <Button disabled>
          <Lock className="mr-2" /> Locked
        Button>
      );
    }
    if (isSubmissionTask) {
        return (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <Play className="mr-2" /> Start Task
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                        <DialogTitle>{task.topic}</DialogTitle>
                        <DialogDescription>{task.description}</DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="answer"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Your Answer</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Provide your detailed answer here..."
                                                className="min-h-[200px]"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? "Submitting..." : "Submit for Review"}
                            </Button>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        );
    }
    return (
      <Button onClick={handleComplete}>
        <Play className="mr-2" /> Mark as Complete
      </Button>
    );
  };

  return (
    <Card className={`transition-all ${isLocked ? 'bg-muted/50 opacity-60' : 'bg-card'} ${task.completed ? 'border-green-500' : ''}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-lg">{task.topic}</CardTitle>
                <CardDescription>
                    {task.taskType.charAt(0).toUpperCase() + task.taskType.slice(1)} Task
                </CardDescription>
            </div>
            <Badge variant={task.completed ? "default" : "secondary"} className={task.completed ? "bg-green-500" : ""}>
                +50 pts
            </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{task.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <Badge variant="outline">{task.bloomsTaxonomyLevel}</Badge>
        {renderFooter()}
      </CardFooter>
    </Card>
  );
}
