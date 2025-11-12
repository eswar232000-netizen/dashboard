import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const badges = [
    { name: "Crypto Novice", description: "Completed the Introduction to Crypto unit.", image: "https://picsum.photos/seed/badge1/200/200", hint: "bronze medal" },
    { name: "Blockchain Builder", description: "Mastered the Blockchain Technology unit.", image: "https://picsum.photos/seed/badge2/200/200", hint: "silver medal" },
    { name: "Market Maven", description: "Aced the Cryptocurrency Markets challenges.", image: "https://picsum.photos/seed/badge3/200/200", hint: "gold medal" },
    { name: "Security Sensei", description: "Passed all security tasks.", image: "https://picsum.photos/seed/badge4/200/200", hint: "platinum trophy" },
];

export function BadgesCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Badges</CardTitle>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
                        {badges.map((badge) => (
                            <Tooltip key={badge.name}>
                                <TooltipTrigger asChild>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="relative size-20 overflow-hidden rounded-full border-4 border-primary/20 shadow-md transition-transform hover:scale-110">
                                            <Image src={badge.image} alt={badge.name} fill style={{ objectFit: 'cover' }} data-ai-hint={badge.hint} />
                                        </div>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-bold">{badge.name}</p>
                                    <p>{badge.description}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </TooltipProvider>
            </CardContent>
        </Card>
    );
}
