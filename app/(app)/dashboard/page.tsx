import { getServerSession } from "next-auth";
import { Activity, BookOpen, CalendarCheck, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { authOptions } from "@/lib/auth";
import { getStudentMetrics } from "@/lib/study";
import { PreviewProgress } from "@/components/layout/preview-progress";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const metrics = await getStudentMetrics(session!.user.id);
  const statCards = [
    { label: "GCSE readiness", value: `${metrics.gcseReadiness}%`, icon: Target },
    { label: "A-Level preparation", value: `${metrics.aLevelReadiness}%`, icon: BookOpen },
    { label: "Correct percentage", value: `${metrics.accuracy}%`, icon: CalendarCheck },
    { label: "Questions attempted", value: String(metrics.total), icon: Activity }
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Today</p>
        <h1 className="text-3xl font-semibold tracking-tight">Study dashboard</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Your practice attempts, mistakes, hint usage, and weak topics are tracked here.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{label}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s recommended study</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {metrics.coachMessages.map((item) => (
              <div key={item} className="rounded-md border bg-card p-4 text-sm">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overall progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>GCSE readiness</span>
                <span>{metrics.gcseReadiness}%</span>
              </div>
              <Progress value={metrics.gcseReadiness} />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>A-Level preparation</span>
                <span>{metrics.aLevelReadiness}%</span>
              </div>
              <Progress value={metrics.aLevelReadiness} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weakest 5 topics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {metrics.weakestTopics.length === 0 ? (
              <p className="text-sm text-muted-foreground">Complete a quiz to reveal weak areas.</p>
            ) : (
              metrics.weakestTopics.map((topic) => (
                <div key={topic.id} className="rounded-md border p-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span>{topic.subject}: {topic.name}</span>
                    <span>{topic.accuracy}%</span>
                  </div>
                  <Progress className="mt-2" value={topic.accuracy} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Strongest 5 topics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {metrics.strongestTopics.length === 0 ? (
              <p className="text-sm text-muted-foreground">Strong topics appear after quiz attempts.</p>
            ) : (
              metrics.strongestTopics.map((topic) => (
                <div key={topic.id} className="rounded-md border p-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span>{topic.subject}: {topic.name}</span>
                    <span>{topic.accuracy}%</span>
                  </div>
                  <Progress className="mt-2" value={topic.accuracy} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
      <PreviewProgress mode="dashboard" />
    </div>
  );
}
