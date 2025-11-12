import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { leaderboardData } from "@/lib/data";
import { Crown, Trophy } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const rankColors = [
    "text-amber-400", // 1st
    "text-slate-400", // 2nd
    "text-amber-600", // 3rd
];

export function LeaderboardPreview() {
    const topStudents = leaderboardData.slice(0, 5);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Leaderboard</CardTitle>
                    <CardDescription>Top 5 students this week</CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm">
                    <Link href="/leaderboard">View All</Link>
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {topStudents.map((student, index) => (
                            <TableRow key={student.id}>
                                <TableCell className="w-12 text-center text-lg font-bold">
                                    {index < 3 ? <Trophy className={`mx-auto size-6 ${rankColors[index]}`} /> : `#${index + 1}`}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="relative size-10 overflow-hidden rounded-full">
                                            <Image src={student.avatar} alt={student.name} fill style={{objectFit: 'cover'}} data-ai-hint="person portrait" />
                                        </div>
                                        <span className="font-medium">{student.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-bold text-lg text-primary">
                                    {student.points.toLocaleString()} pts
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
