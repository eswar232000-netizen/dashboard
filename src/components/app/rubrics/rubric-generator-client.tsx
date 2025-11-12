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
import { Checkbox } from "@/components/ui/checkbox";
import { createRubric } from "@/lib/actions";
import { Wand2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const bloomsTaxonomyLevels = [
  { id: "remembering", label: "Remembering" },
  { id: "understanding", label: "Understanding" },
  { id: "applying", label: "Applying" },
  { id: "analyzing", label: "Analyzing" },
  { id: "evaluating", label: "Evaluating" },
  { id: "creating", label: "Creating" },
] as const;

const formSchema = z.object({
  topic: z.string().min(2, {
    message: "Topic must be at least 2 characters.",
  }),
  bloomsTaxonomyLevels: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one level.",
  }),
});

export function RubricGeneratorClient() {
  const [rubric, setRubric] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      bloomsTaxonomyLevels: ["applying", "creating"],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRubric(null);
    const result = await createRubric(values);
    setRubric(result);
    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Generate Rubric</CardTitle>
          <CardDescription>Create a new rubric for a topic using AI.</CardDescription>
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
                      <Input placeholder="e.g., Smart Contracts Security" {...field} />
                    </FormControl>
                    <FormDescription>
                      The topic for which to generate a rubric.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bloomsTaxonomyLevels"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel>Bloom's Taxonomy Levels</FormLabel>
                      <FormDescription>
                        Select the levels to consider for the rubric.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                    {bloomsTaxonomyLevels.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="bloomsTaxonomyLevels"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Generating..." : "Generate"} <Wand2 className="ml-2" />
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Generated Rubric</CardTitle>
          <CardDescription>The AI-generated rubric will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
            <ScrollArea className="h-[500px] w-full">
            {isLoading && (
              <div className="space-y-4">
                <div className="h-4 w-1/3 rounded-md bg-muted animate-pulse"></div>
                <div className="space-y-2">
                    <div className="h-4 w-full rounded-md bg-muted animate-pulse"></div>
                    <div className="h-4 w-full rounded-md bg-muted animate-pulse"></div>
                    <div className="h-4 w-4/5 rounded-md bg-muted animate-pulse"></div>
                </div>
                 <div className="space-y-2">
                    <div className="h-4 w-full rounded-md bg-muted animate-pulse"></div>
                    <div className="h-4 w-full rounded-md bg-muted animate-pulse"></div>
                    <div className="h-4 w-4/5 rounded-md bg-muted animate-pulse"></div>
                </div>
              </div>
            )}
            {rubric && (
                <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 font-sans text-sm text-muted-foreground">{rubric}</pre>
            )}
            {!rubric && !isLoading && (
                <div className="flex h-full min-h-[200px] items-center justify-center rounded-md border-2 border-dashed">
                    <p className="text-muted-foreground">Your rubric will be shown here.</p>
                </div>
            )}
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
