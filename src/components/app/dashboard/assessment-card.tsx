import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AssessmentCard() {
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Final Assessment</CardTitle>
                <CardDescription>End of Semester Alternative Assessment</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-muted-foreground">
                    Apply your knowledge in a real-world project. This final assessment will test your understanding of blockchain technologies through a practical simulation.
                </p>
            </CardContent>
            <div className="p-6 pt-0">
                <Button>
                    Start Assessment <ArrowRight />
                </Button>
            </div>
        </Card>
    );
}
