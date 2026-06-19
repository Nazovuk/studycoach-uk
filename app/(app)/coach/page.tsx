import { getServerSession } from "next-auth";
import { MessageSquareText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { getStudentMetrics } from "@/lib/study";

export default async function CoachPage() {
  const session = await getServerSession(authOptions);
  const metrics = await getStudentMetrics(session!.user.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Study Coach</p>
        <h1 className="text-3xl font-semibold tracking-tight">Rules-based coaching</h1>
        <p className="mt-2 text-muted-foreground">
          These comments come from stored attempts and curriculum data. AI can be added later as an optional layer.
        </p>
      </div>

      <div className="grid gap-4">
        {metrics.coachMessages.map((message) => (
          <Card key={message}>
            <CardContent className="flex items-start gap-3 pt-6">
              <MessageSquareText className="mt-0.5 h-5 w-5 text-primary" />
              <p>{message}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Optional AI layer boundary</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          AI should only explain, simplify, generate similar practice, or create revision plans using stored lessons,
          definitions, worked examples, questions, and solutions as context.
        </CardContent>
      </Card>
    </div>
  );
}
