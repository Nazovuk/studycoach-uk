import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { findFallbackQuestion } from "@/lib/fallback-curriculum";
import { prisma } from "@/lib/prisma";
import { normaliseAnswer } from "@/lib/study";

const attemptSchema = z.object({
  questionId: z.string(),
  answer: z.string().min(1),
  hintsUsed: z.number().int().min(0).default(0),
  timeSpentSec: z.number().int().min(0).default(0)
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const parsed = attemptSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid answer." }, { status: 400 });
  }

  let question;

  try {
    question = await prisma.question.findUnique({
    where: { id: parsed.data.questionId },
    include: {
      answers: true,
      options: true,
      hints: { orderBy: { order: "asc" } },
      solutions: true,
      topic: true,
      subtopic: true
    }
    });
  } catch {
    const fallbackQuestion = findFallbackQuestion(parsed.data.questionId);
    const correctOption = fallbackQuestion?.options.find((option) => option.isCorrect);
    const answer = parsed.data.answer.toUpperCase();
    const isCorrect = correctOption ? answer === correctOption.label : answer === "B";

    return NextResponse.json({
      isCorrect,
      correctAnswer: correctOption ? `${correctOption.label}. ${correctOption.content}` : "B",
      explanation: "Preview mode answer check.",
      solution: {
        steps: fallbackQuestion?.solution?.steps ?? ["Use the lesson method.", "Substitute carefully.", "Choose the matching option."],
        finalAnswer: fallbackQuestion?.solution?.finalAnswer ?? correctOption?.content ?? "B"
      }
    });
  }

  if (!question) {
    return NextResponse.json({ error: "Question not found." }, { status: 404 });
  }

  const submitted = normaliseAnswer(parsed.data.answer);
  const accepted = question.answers.map((answer) => normaliseAnswer(answer.acceptedAnswer));
  const correctOption = question.options.find((option) => option.isCorrect);
  const numericSubmitted = Number.parseFloat(submitted.replace(/[^0-9.-]/g, ""));
  const numericAccepted = accepted
    .map((answer) => Number.parseFloat(answer.replace(/[^0-9.-]/g, "")))
    .filter((value) => Number.isFinite(value));
  const isCorrect =
    accepted.includes(submitted) ||
    numericAccepted.some((value) => Math.abs(value - numericSubmitted) <= Math.max(0.05, Math.abs(value) * 0.01)) ||
    (correctOption ? submitted === normaliseAnswer(correctOption.label) : false);

  await prisma.attempt.create({
    data: {
      userId: session.user.id,
      questionId: question.id,
      topicId: question.topicId,
      subtopicId: question.subtopicId,
      submittedAnswer: parsed.data.answer,
      isCorrect,
      status: isCorrect ? "CORRECT" : "INCORRECT",
      hintsUsed: parsed.data.hintsUsed,
      timeSpentSec: parsed.data.timeSpentSec
    }
  });

  if (!isCorrect) {
    const solution = question.solutions[0];

    await prisma.mistakeLog.create({
      data: {
        userId: session.user.id,
        questionId: question.id,
        topicId: question.topicId,
        subtopicId: question.subtopicId,
        mistakeSummary: `Missed a ${question.subtopic.name} question.`,
        correction: solution?.finalAnswer ?? question.answers[0]?.acceptedAnswer ?? "Review the lesson and retry."
      }
    });
  }

  const solution = question.solutions[0];

  return NextResponse.json({
    isCorrect,
    correctAnswer: correctOption?.label ?? question.answers[0]?.acceptedAnswer ?? "",
    explanation: question.explanation,
    solution: solution
      ? {
          steps: solution.steps,
          finalAnswer: solution.finalAnswer
        }
      : null
  });
}
