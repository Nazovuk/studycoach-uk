import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, BookOpen, Calculator, Lightbulb } from "lucide-react";
import { QuizPanel } from "@/components/layout/quiz-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFallbackSubtopic } from "@/lib/fallback-curriculum";
import { prisma } from "@/lib/prisma";

export default async function SubtopicStudyPage({
  params
}: {
  params: Promise<{ subjectId: string; topicId: string; subtopicId: string }>;
}) {
  const { subjectId, topicId, subtopicId } = await params;
  let subtopic: any;

  try {
    subtopic = await prisma.subtopic.findFirst({
      where: { id: subtopicId, topicId, topic: { subjectId } },
      include: {
        topic: { include: { subject: { include: { qualification: true, examBoard: true } } } },
        lessons: { orderBy: { displayOrder: "asc" } },
        formulas: true,
        definitions: true,
        examples: true,
        youtubeLinks: true,
        questions: {
          take: 10,
          include: {
            options: true,
            hints: { orderBy: { order: "asc" } }
          },
          orderBy: { id: "asc" }
        }
      }
    });
  } catch {
    subtopic = getFallbackSubtopic(subjectId, topicId, subtopicId);
  }

  if (!subtopic) {
    notFound();
  }

  const lesson = subtopic.lessons[0];

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost">
        <Link href="/subjects">
          <ArrowLeft className="h-4 w-4" />
          Back to subjects
        </Link>
      </Button>

      <div>
        <div className="flex flex-wrap gap-2">
          <Badge>{subtopic.topic.subject.qualification.name}</Badge>
          <Badge>{subtopic.topic.subject.examBoard.name}</Badge>
          <Badge>{subtopic.topic.subject.name}</Badge>
          <Badge>{subtopic.difficulty.replaceAll("_", " ")}</Badge>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{subtopic.name}</h1>
        <p className="mt-2 text-muted-foreground">{subtopic.description}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {lesson?.title ?? "Lesson"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 leading-relaxed">
              <p>{lesson?.content ?? "Lesson content will appear here."}</p>
              {lesson?.examTips ? (
                <div className="rounded-md bg-secondary p-4 text-sm text-secondary-foreground">
                  <p className="font-semibold">Exam tip</p>
                  <p className="mt-1">{lesson.examTips}</p>
                </div>
              ) : null}
              {lesson?.commonMistakes ? (
                <div className="rounded-md border p-4 text-sm">
                  <p className="font-semibold">Common mistakes</p>
                  <p className="mt-1 text-muted-foreground">{lesson.commonMistakes}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Worked examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {subtopic.examples.map((example: any) => (
                <div key={example.id} className="rounded-md border p-4">
                  <p className="font-medium">{example.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{example.prompt}</p>
                  <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
                    {Array.isArray(example.steps)
                      ? example.steps.map((step: any, index: number) => <li key={index}>{String(step)}</li>)
                      : null}
                  </ol>
                  <p className="mt-2 text-sm font-medium">{example.finalAnswer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Key formulas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {subtopic.formulas.map((formula: any) => (
                <div key={formula.id} className="rounded-md border p-3 text-sm">
                  <p className="font-medium">{formula.label}</p>
                  <p className="mt-1 font-mono">{formula.expression}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5" />
                Key definitions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {subtopic.definitions.map((definition: any) => (
                <div key={definition.id} className="text-sm">
                  <p className="font-medium">{definition.term}</p>
                  <p className="text-muted-foreground">{definition.meaning}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Video support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {subtopic.youtubeLinks.map((link: any) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-md border p-3 text-sm hover:bg-accent"
                >
                  {link.title}
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Practice test</h2>
          <p className="mt-1 text-muted-foreground">
            Answer, request hints, then view the full solution. Attempts are logged to your dashboard.
          </p>
        </div>
        <QuizPanel
          questions={subtopic.questions.map((question: any) => ({
            ...question,
            subtopicName: subtopic.name
          }))}
        />
      </section>
    </div>
  );
}
