import { ProgressSummaryCard } from "@/components/app/dashboard/progress-summary-card";
import { BadgesCard } from "@/components/app/dashboard/badges-card";
import { LeaderboardPreview } from "@/components/app/dashboard/leaderboard-preview";
import { AssessmentCard } from "@/components/app/dashboard/assessment-card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <ProgressSummaryCard />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <LeaderboardPreview />
        </div>
        <div className="lg:col-span-1">
            <AssessmentCard />
        </div>
      </div>
      <BadgesCard />
    </div>
  );
}
