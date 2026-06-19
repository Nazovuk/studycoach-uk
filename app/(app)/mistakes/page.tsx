import Link from "next/link";
import { getServerSession } from "next-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PreviewProgress } from "@/components/layout/preview-progress";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function cleanPrompt(prompt: string) {
  return prompt
    .replace(/^(GCSE|A Level)\s+(Maths|Biology|Chemistry|Physics)\s+[^:]+:\s*/i, "")
    .replace(/\s+\((Geometry|Number|Algebra|Ratio|Probability|Statistics|Pure Mathematics|Mechanics):\s*[^)]+\)$/i, "")
    .trim();
}

export default async function MistakesPage() {
  const session = await getServerSession(authOptions);
  let mistakes: any[];

  try {
    mistakes = await prisma.mistakeLog.findMany({
    where: { userId: session!.user.id },
    include: {
      topic: { include: { subject: true } },
      subtopic: true,
      question: true
    },
    orderBy: { createdAt: "desc" },
    take: 50
    });
  } catch {
    mistakes = [];
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Mistake log</p>
        <h1 className="text-3xl font-semibold tracking-tight">Review incorrect answers</h1>
        <p className="mt-2 text-muted-foreground">
          Incorrect answers are saved here with correction, retry path, accuracy summary and exportable attempt data.
        </p>
      </div>

      <div className="space-y-4">
        <PreviewProgress mode="mistakes" />
        {mistakes.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-sm text-muted-foreground">
              No mistakes yet. Complete a practice test to start building your log.
            </CardContent>
          </Card>
        ) : (
          mistakes.map((mistake) => (
            <Card key={mistake.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {mistake.topic.subject.name}: {mistake.subtopic.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="font-medium">{mistake.mistakeSummary}</p>
                <p className="text-muted-foreground">{cleanPrompt(mistake.question.prompt)}</p>
                <div className="rounded-md bg-secondary p-3 text-secondary-foreground">
                  {mistake.correction}
                </div>
                <Button asChild size="sm">
                  <Link href={`/subjects/${mistake.topic.subjectId}/topics/${mistake.topicId}/subtopics/${mistake.subtopicId}`}>
                    Retry topic
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
