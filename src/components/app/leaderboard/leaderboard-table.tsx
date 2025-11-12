import Image from "next/image";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { leaderboardData } from "@/lib/data";
import { Trophy } from "lucide-react";

const rankColors = [
    "text-amber-400", // 1st
    "text-slate-400", // 2nd
    "text-amber-600", // 3rd
];

export function LeaderboardTable() {
    // Sort by points descending
    const sortedData = [...leaderboardData].sort((a, b) => b.points - a.points);

    return (
        <div className="rounded-lg border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-20 text-center">Rank</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedData.map((student, index) => (
                        <TableRow key={student.id} className={index < 3 ? 'bg-primary/5' : ''}>
                            <TableCell className="w-20 text-center text-lg font-bold">
                                {index < 3 ? <Trophy className={`mx-auto size-7 ${rankColors[index]}`} /> : `#${index + 1}`}
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <div className="relative size-12 overflow-hidden rounded-full">
                                        <Image src={student.avatar} alt={student.name} fill style={{objectFit: 'cover'}} data-ai-hint="person portrait" />
                                    </div>
                                    <span className="font-medium text-base">{student.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-bold text-xl text-primary">
                                {student.points.toLocaleString()}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
