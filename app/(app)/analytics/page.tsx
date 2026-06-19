import { getServerSession } from "next-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { authOptions } from "@/lib/auth";
import { getStudentMetrics } from "@/lib/study";
import { PreviewProgress } from "@/components/layout/preview-progress";

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);
  const metrics = await getStudentMetrics(session!.user.id);
  const minutes = Math.round(metrics.timeSpentSec / 60);
  const hintRate = metrics.total === 0 ? 0 : Math.round((metrics.hintsUsed / metrics.total) * 100);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Performance analytics</p>
        <h1 className="text-3xl font-semibold tracking-tight">Progress by topic</h1>
        <p className="mt-2 text-muted-foreground">
          Accuracy, hint usage, time spent, strongest topics, and weakest topics are calculated from attempts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader><CardTitle className="text-sm">Attempted</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{metrics.total}</CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Correct</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{metrics.correct}</CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Incorrect</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{metrics.incorrect}</CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Time spent</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{minutes}m</CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hint usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex justify-between text-sm">
            <span>Hints per attempt</span>
            <span>{hintRate}%</span>
          </div>
          <Progress value={hintRate} />
        </CardContent>
      </Card>
      <PreviewProgress mode="analytics" />

      <div className="grid gap-4 lg:grid-cols-2">
        <TopicList title="Weakest topics" topics={metrics.weakestTopics} />
        <TopicList title="Strongest topics" topics={metrics.strongestTopics} />
      </div>
    </div>
  );
}

function TopicList({
  title,
  topics
}: {
  title: string;
  topics: Array<{ id: string; subject: string; name: string; accuracy: number; attempted: number }>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {topics.length === 0 ? (
          <p className="text-sm text-muted-foreground">Complete a quiz to populate this section.</p>
        ) : (
          topics.map((topic) => (
            <div key={topic.id} className="rounded-md border p-3">
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span>{topic.subject}: {topic.name}</span>
                <span>{topic.accuracy}%</span>
              </div>
              <Progress value={topic.accuracy} />
              <p className="mt-2 text-xs text-muted-foreground">{topic.attempted} attempts</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
