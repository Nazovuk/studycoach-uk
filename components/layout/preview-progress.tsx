"use client";

import { useEffect, useState } from "react";
import { Download, Table2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export type PreviewAttempt = {
  id: string;
  prompt: string;
  subtopicName: string;
  submittedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  createdAt: string;
};

export const PREVIEW_ATTEMPTS_KEY = "studycoach-preview-attempts";
export const PREVIEW_COMPLETED_SUBTOPICS_KEY = "studycoach-completed-subtopics";
export const PREVIEW_QUESTION_STATE_KEY = "studycoach-question-state";

function cleanPrompt(prompt: string) {
  return prompt
    .replace(/^(GCSE|A Level)\s+(Maths|Biology|Chemistry|Physics)\s+[^:]+:\s*/i, "")
    .replace(/^\(([^)]+):\s*[^)]+\)\s*/i, "")
    .replace(/\s+\((Geometry|Number|Algebra|Ratio|Probability|Statistics|Pure Mathematics|Mechanics):\s*[^)]+\)$/i, "")
    .trim();
}

export function savePreviewAttempt(attempt: PreviewAttempt) {
  const existing = JSON.parse(localStorage.getItem(PREVIEW_ATTEMPTS_KEY) ?? "[]") as PreviewAttempt[];
  localStorage.setItem(PREVIEW_ATTEMPTS_KEY, JSON.stringify([{ ...attempt, prompt: cleanPrompt(attempt.prompt) }, ...existing].slice(0, 5000)));
}

export type PreviewQuestionState = Record<string, { answer: string; isCorrect: boolean; correctAnswer: string; completedAt: string }>;

export function getPreviewQuestionState() {
  return JSON.parse(localStorage.getItem(PREVIEW_QUESTION_STATE_KEY) ?? "{}") as PreviewQuestionState;
}

export function savePreviewQuestionState(questionId: string, state: PreviewQuestionState[string]) {
  const existing = getPreviewQuestionState();
  localStorage.setItem(PREVIEW_QUESTION_STATE_KEY, JSON.stringify({ ...existing, [questionId]: state }));
}

export function resetPreviewQuestionState(questionIds: string[]) {
  const existing = getPreviewQuestionState();
  for (const questionId of questionIds) {
    delete existing[questionId];
  }
  localStorage.setItem(PREVIEW_QUESTION_STATE_KEY, JSON.stringify(existing));
}

export function markPreviewSubtopicComplete(subtopicId: string) {
  const existing = JSON.parse(localStorage.getItem(PREVIEW_COMPLETED_SUBTOPICS_KEY) ?? "[]") as string[];
  if (!existing.includes(subtopicId)) {
    localStorage.setItem(PREVIEW_COMPLETED_SUBTOPICS_KEY, JSON.stringify([...existing, subtopicId]));
  }
}

export function PreviewProgress({ mode }: { mode: "dashboard" | "mistakes" | "analytics" }) {
  const [attempts, setAttempts] = useState<PreviewAttempt[]>([]);

  useEffect(() => {
    setAttempts(JSON.parse(localStorage.getItem(PREVIEW_ATTEMPTS_KEY) ?? "[]"));
  }, []);

  const correct = attempts.filter((attempt) => attempt.isCorrect).length;
  const accuracy = attempts.length === 0 ? 0 : Math.round((correct / attempts.length) * 100);
  const mistakes = attempts.filter((attempt) => !attempt.isCorrect);
  const topicStats = attempts.reduce<Record<string, { attempted: number; mistakes: number }>>((acc, attempt) => {
    acc[attempt.subtopicName] ??= { attempted: 0, mistakes: 0 };
    acc[attempt.subtopicName].attempted += 1;
    if (!attempt.isCorrect) acc[attempt.subtopicName].mistakes += 1;
    return acc;
  }, {});
  const weakest = Object.entries(topicStats)
    .map(([name, stat]) => ({ name, ...stat, accuracy: Math.round(((stat.attempted - stat.mistakes) / stat.attempted) * 100) }))
    .sort((a, b) => b.mistakes - a.mistakes || a.accuracy - b.accuracy)
    .slice(0, 6);

  function exportCsv() {
    const rows = [
      ["createdAt", "subtopic", "isCorrect", "submittedAnswer", "correctAnswer", "prompt"],
      ...attempts.map((attempt) => [
        attempt.createdAt,
        attempt.subtopicName,
        String(attempt.isCorrect),
        attempt.submittedAnswer,
        attempt.correctAnswer,
        cleanPrompt(attempt.prompt)
      ])
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "studycoach-attempt-log.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (mode === "mistakes") {
    return (
      <div className="space-y-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <CardTitle className="text-base">Attempt and mistake summary</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={exportCsv} disabled={attempts.length === 0}>
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-4">
              <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Attempts</p><p className="text-2xl font-semibold">{attempts.length}</p></div>
              <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Mistakes</p><p className="text-2xl font-semibold">{mistakes.length}</p></div>
              <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Accuracy</p><p className="text-2xl font-semibold">{accuracy}%</p></div>
              <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Topics touched</p><p className="text-2xl font-semibold">{Object.keys(topicStats).length}</p></div>
            </div>
            <Progress value={accuracy} />
            {weakest.length > 0 ? (
              <div className="grid gap-2 md:grid-cols-2">
                {weakest.map((item) => (
                  <div key={item.name} className="rounded-md border p-3 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium">{item.name}</span>
                      <span className={item.accuracy >= 70 ? "text-green-700" : "text-red-700"}>{item.accuracy}%</span>
                    </div>
                    <p className="mt-1 text-muted-foreground">{item.mistakes} mistakes from {item.attempted} attempts</p>
                  </div>
                ))}
              </div>
            ) : null}
          </CardContent>
        </Card>
        {mistakes.length === 0 ? (
          <Card><CardContent className="pt-6 text-sm text-muted-foreground">No preview mistakes yet.</CardContent></Card>
        ) : (
          mistakes.map((mistake) => (
            <Card key={`${mistake.id}-${mistake.createdAt}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Table2 className="h-4 w-4" />
                  {mistake.subtopicName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>{cleanPrompt(mistake.prompt)}</p>
                <p className="text-muted-foreground">Your answer: {mistake.submittedAnswer || "No answer saved"}</p>
                <p className="rounded-md bg-secondary p-3 text-secondary-foreground">Correct answer: {mistake.correctAnswer}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{mode === "analytics" ? "Preview analytics" : "Preview progress from this browser"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Attempted</p><p className="text-2xl font-semibold">{attempts.length}</p></div>
          <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Correct</p><p className="text-2xl font-semibold">{correct}</p></div>
          <div className="rounded-md border p-3"><p className="text-sm text-muted-foreground">Accuracy</p><p className="text-2xl font-semibold">{accuracy}%</p></div>
        </div>
        <Progress value={accuracy} />
      </CardContent>
    </Card>
  );
}
