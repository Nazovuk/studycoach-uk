"use client";

import { useEffect, useMemo, useState } from "react";
import type { Hint, QuestionOption } from "@prisma/client";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QuestionVisual } from "@/components/layout/question-visual";
import {
  getPreviewQuestionState,
  markPreviewSubtopicComplete,
  resetPreviewQuestionState,
  savePreviewAttempt,
  savePreviewQuestionState
} from "@/components/layout/preview-progress";

type QuizQuestion = {
  id: string;
  prompt: string;
  type: string;
  marks: number;
  subtopicName: string;
  options: QuestionOption[];
  hints: Hint[];
};

type Result = {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string | null;
  solution: { steps: unknown; finalAnswer: string } | null;
};

export function QuizPanel({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hintCounts, setHintCounts] = useState<Record<string, number>>({});
  const [results, setResults] = useState<Record<string, Result>>({});
  const [visibleCount, setVisibleCount] = useState(20);
  const startedAt = useMemo(() => Date.now(), []);
  const visibleQuestions = questions.slice(0, visibleCount);
  const subtopicId = questions[0]?.id.split("-q")[0] ?? "";
  const completedCount = questions.filter((question) => results[question.id]).length;
  const isComplete = questions.length > 0 && completedCount === questions.length;

  useEffect(() => {
    const saved = getPreviewQuestionState();
    const restoredAnswers: Record<string, string> = {};
    const restoredResults: Record<string, Result> = {};

    for (const question of questions) {
      const state = saved[question.id];
      if (!state) continue;
      restoredAnswers[question.id] = state.answer;
      restoredResults[question.id] = {
        isCorrect: state.isCorrect,
        correctAnswer: state.correctAnswer,
        explanation: "Restored saved attempt from this browser.",
        solution: null
      };
    }

    setAnswers(restoredAnswers);
    setResults(restoredResults);
  }, [questions]);

  useEffect(() => {
    if (isComplete && subtopicId) {
      markPreviewSubtopicComplete(subtopicId);
    }
  }, [isComplete, subtopicId]);

  async function submit(question: QuizQuestion) {
    const response = await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: question.id,
        answer: answers[question.id] ?? "",
        hintsUsed: hintCounts[question.id] ?? 0,
        timeSpentSec: Math.max(1, Math.round((Date.now() - startedAt) / 1000))
      })
    });

    const payload = await response.json();

    if (response.ok) {
      setResults((current) => ({ ...current, [question.id]: payload }));
      savePreviewQuestionState(question.id, {
        answer: answers[question.id] ?? "",
        isCorrect: payload.isCorrect,
        correctAnswer: payload.correctAnswer,
        completedAt: new Date().toISOString()
      });
      savePreviewAttempt({
        id: question.id,
        prompt: question.prompt,
        subtopicName: question.subtopicName,
        submittedAnswer: answers[question.id] ?? "",
        correctAnswer: payload.correctAnswer,
        isCorrect: payload.isCorrect,
        createdAt: new Date().toISOString()
      });
    }
  }

  function resetTest() {
    resetPreviewQuestionState(questions.map((question) => question.id));
    setAnswers({});
    setHintCounts({});
    setResults({});
    setVisibleCount(20);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-card p-4 text-sm">
        <div>
          <p className="font-medium text-foreground">
            {completedCount}/{questions.length} questions completed
          </p>
          <p className="text-muted-foreground">Showing {visibleQuestions.length}. You can leave and continue later.</p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={resetTest}>
          <RotateCcw className="h-4 w-4" />
          Reset answers
        </Button>
      </div>
      {visibleQuestions.map((question, index) => {
        const hintCount = hintCounts[question.id] ?? 0;
        const result = results[question.id];

        return (
          <Card key={question.id}>
            <CardHeader>
              <CardTitle className="flex items-start justify-between gap-4 text-base">
                <span>
                  Question {index + 1} <span className="text-muted-foreground">({question.marks} marks)</span>
                </span>
                <span className="flex items-center gap-2">
                  {result ? (
                    <span className={result.isCorrect ? "text-xs font-medium text-green-700" : "text-xs font-medium text-red-700"}>
                      {result.isCorrect ? "Solved" : "Review"}
                    </span>
                  ) : null}
                  <span className="text-xs uppercase text-muted-foreground">{question.type.replaceAll("_", " ")}</span>
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">{question.prompt}</p>
              <QuestionVisual subtopicName={question.subtopicName} questionIndex={index} />

              {question.options.length > 0 ? (
                <div className="grid gap-2">
                  {question.options.map((option) => (
                    <Label
                      key={option.id}
                      className="flex cursor-pointer items-start gap-3 rounded-md border p-3"
                    >
                      <input
                        name={question.id}
                        type="radio"
                        value={option.label}
                        onChange={(event) =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: event.target.value
                          }))
                        }
                      />
                      <span>
                        <span className="font-semibold">{option.label}.</span> {option.content}
                      </span>
                    </Label>
                  ))}
                </div>
              ) : (
                <Input
                  placeholder="Type your answer"
                  value={answers[question.id] ?? ""}
                  onChange={(event) =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]: event.target.value
                    }))
                  }
                />
              )}

              {hintCount > 0 ? (
                <div className="space-y-2">
                  {question.hints.slice(0, hintCount).map((hint) => (
                    <div key={hint.id} className="rounded-md bg-accent p-3 text-sm text-accent-foreground">
                      {hint.content}
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setHintCounts((current) => ({
                      ...current,
                      [question.id]: Math.min(question.hints.length, hintCount + 1)
                    }))
                  }
                  disabled={hintCount >= question.hints.length}
                >
                  <HelpCircle className="h-4 w-4" />
                  Hint
                </Button>
                <Button type="button" onClick={() => submit(question)} disabled={!answers[question.id]}>
                  Check answer
                </Button>
              </div>

              {result ? (
                <div
                  className={
                    result.isCorrect
                      ? "rounded-md border border-green-200 bg-green-50 p-4 text-green-900"
                      : "rounded-md border border-red-200 bg-red-50 p-4 text-red-900"
                  }
                >
                  <div className="mb-2 flex items-center gap-2 font-semibold">
                    {result.isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    {result.isCorrect ? "Correct" : "Not quite"}
                  </div>
                  <p className="text-sm">Correct answer: {result.correctAnswer}</p>
                  {result.solution ? (
                    <div className="mt-3 text-sm">
                      <p className="font-medium">Solution</p>
                      <ol className="mt-2 list-decimal space-y-1 pl-5">
                        {Array.isArray(result.solution.steps)
                          ? result.solution.steps.map((step, stepIndex) => (
                              <li key={`${question.id}-${stepIndex}`}>{String(step)}</li>
                            ))
                          : null}
                      </ol>
                      <p className="mt-2">{result.solution.finalAnswer}</p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
      {visibleCount < questions.length ? (
        <Button type="button" variant="outline" className="w-full" onClick={() => setVisibleCount((count) => Math.min(count + 20, questions.length))}>
          Load 20 more questions
        </Button>
      ) : null}
      {isComplete ? (
        <div className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-900">
          <p className="font-semibold">Test completed</p>
          <p className="mt-1">This subtopic is marked complete in the curriculum browser. Use reset if you want to repeat it from the start.</p>
        </div>
      ) : null}
    </div>
  );
}
