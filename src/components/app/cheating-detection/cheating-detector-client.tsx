"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { checkAnswerForPlagiarism } from "@/lib/actions";
import { ShieldCheck } from "lucide-react";
import type { DetectCheatingOutput } from "@/ai/flows/detect-cheating";
import { Progress } from "@/components/ui/progress";

const formSchema = z.object({
  topic: z.string().min(2, { message: "Topic must be at least 2 characters." }),
  studentAnswer: z.string().min(50, { message: "Answer must be at least 50 characters." }),
});

export function CheatingDetectorClient() {
  const [result, setResult] = useState<DetectCheatingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "Introduction to Bitcoin",
      studentAnswer: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const plagiarismResult = await checkAnswerForPlagiarism({
      ...values,
      courseName: "Cryptocurrency and Blockchain Technologies"
    });
    setResult(plagiarismResult);
    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Plagiarism Checker</CardTitle>
          <CardDescription>Analyze student work for originality.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Smart Contracts" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="studentAnswer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Answer</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste the student's answer here." className="min-h-[200px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Analyzing..." : "Analyze"} <ShieldCheck className="ml-2" />
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Analysis Result</CardTitle>
          <CardDescription>The plagiarism analysis will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-4">
              <div className="h-8 w-1/2 rounded-md bg-muted animate-pulse"></div>
              <div className="h-4 w-1/4 rounded-md bg-muted animate-pulse"></div>
              <div className="h-20 w-full rounded-md bg-muted animate-pulse"></div>
            </div>
          )}
          {result && (
            <div className="space-y-4">
                <div className={`rounded-lg p-4 ${result.isPlagiarized ? 'bg-destructive/10 text-destructive' : 'bg-green-500/10 text-green-700'}`}>
                    <h3 className="font-bold text-lg">{result.isPlagiarized ? "Plagiarism Detected" : "Original Work"}</h3>
                </div>

                <div>
                    <div className="flex justify-between mb-1">
                        <p className="font-medium">Similarity Score</p>
                        <p className="font-bold">{ (result.similarityScore * 100).toFixed(2) }%</p>
                    </div>
                    <Progress value={result.similarityScore * 100} />
                </div>

                <div>
                    <h4 className="font-bold mb-2">Explanation:</h4>
                    <p className="text-sm text-muted-foreground">{result.explanation}</p>
                </div>
            </div>
          )}
          {!result && !isLoading && (
            <div className="flex h-full min-h-[200px] items-center justify-center rounded-md border-2 border-dashed">
              <p className="text-muted-foreground">Analysis will be shown here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
