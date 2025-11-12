import { LeaderboardTable } from "@/components/app/leaderboard/leaderboard-table";
import { Card, CardContent } from "@/components/ui/card";

export default function LeaderboardPage() {
  return (
    <Card>
        <CardContent className="p-0">
            <LeaderboardTable />
        </CardContent>
    </Card>
  );
}
