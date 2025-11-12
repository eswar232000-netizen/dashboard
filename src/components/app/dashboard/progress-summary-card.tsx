import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Medal, Target, Trophy } from "lucide-react";

const summaryData = [
    { title: "Points Earned", value: "1,250", icon: Medal, color: "text-amber-500" },
    { title: "Tasks Completed", value: "24 / 40", icon: Target, color: "text-green-500" },
    { title: "Current Rank", value: "#1", icon: Trophy, color: "text-sky-500" },
];

export function ProgressSummaryCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Progress Summary</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {summaryData.map((item) => (
                        <div key={item.title} className="flex items-start gap-4 rounded-lg bg-background p-4 shadow-inner">
                             <div className={`rounded-md bg-primary/10 p-2 ${item.color}`}>
                                <item.icon className="size-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
                                <p className="text-2xl font-bold">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
