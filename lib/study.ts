import { prisma } from "@/lib/prisma";

export function normaliseAnswer(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export async function getStudentMetrics(userId: string) {
  let attempts: Array<{
    id: string;
    topicId: string;
    isCorrect: boolean;
    hintsUsed: number;
    timeSpentSec: number;
    createdAt: Date;
    topic: { name: string; subject: { name: string } };
  }>;

  try {
    attempts = await prisma.attempt.findMany({
    where: { userId },
    include: {
      topic: { include: { subject: true } },
      subtopic: true,
      question: true
    },
    orderBy: { createdAt: "desc" }
    });
  } catch {
    attempts = [];
  }

  const total = attempts.length;
  const correct = attempts.filter((attempt) => attempt.isCorrect).length;
  const incorrect = total - correct;
  const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100);
  const hintsUsed = attempts.reduce((sum, attempt) => sum + attempt.hintsUsed, 0);
  const timeSpentSec = attempts.reduce((sum, attempt) => sum + attempt.timeSpentSec, 0);

  const byTopic = new Map<
    string,
    {
      id: string;
      name: string;
      subject: string;
      attempted: number;
      correct: number;
      hints: number;
    }
  >();

  for (const attempt of attempts) {
    const existing =
      byTopic.get(attempt.topicId) ??
      {
        id: attempt.topicId,
        name: attempt.topic.name,
        subject: attempt.topic.subject.name,
        attempted: 0,
        correct: 0,
        hints: 0
      };

    existing.attempted += 1;
    existing.correct += attempt.isCorrect ? 1 : 0;
    existing.hints += attempt.hintsUsed;
    byTopic.set(attempt.topicId, existing);
  }

  const topics = [...byTopic.values()].map((topic) => ({
    ...topic,
    accuracy: topic.attempted === 0 ? 0 : Math.round((topic.correct / topic.attempted) * 100),
    hintRate: topic.attempted === 0 ? 0 : Math.round((topic.hints / topic.attempted) * 100)
  }));

  const weakestTopics = topics
    .filter((topic) => topic.attempted > 0)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);

  const strongestTopics = topics
    .filter((topic) => topic.attempted > 0)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, 5);

  const recentScores = attempts.slice(0, 10);

  const coachMessages = buildCoachMessages({
    accuracy,
    total,
    hintsUsed,
    weakestTopics,
    strongestTopics
  });

  return {
    total,
    correct,
    incorrect,
    accuracy,
    hintsUsed,
    timeSpentSec,
    weakestTopics,
    strongestTopics,
    recentScores,
    coachMessages,
    gcseReadiness: Math.min(100, Math.round(accuracy * 0.7 + Math.min(total, 200) * 0.15)),
    aLevelReadiness: Math.min(100, Math.round(accuracy * 0.35 + Math.min(total, 200) * 0.08))
  };
}

function buildCoachMessages({
  accuracy,
  total,
  hintsUsed,
  weakestTopics,
  strongestTopics
}: {
  accuracy: number;
  total: number;
  hintsUsed: number;
  weakestTopics: Array<{ name: string; subject: string; accuracy: number; hintRate: number }>;
  strongestTopics: Array<{ name: string; subject: string; accuracy: number }>;
}) {
  const messages: string[] = [];

  if (strongestTopics[0] && weakestTopics[0]) {
    messages.push(
      `You are strong in ${strongestTopics[0].name} but weaker in ${weakestTopics[0].name}.`
    );
  }

  if (weakestTopics[0]) {
    messages.push(`Revise ${weakestTopics[0].name} before attempting harder exam-style questions.`);
    messages.push(`Repeat ${weakestTopics[0].name} in 48 hours.`);
  }

  if (total > 0 && Math.round((hintsUsed / total) * 100) >= 50) {
    messages.push("You used hints in many questions, so practise recall before timed tests.");
  }

  if (total === 0) {
    messages.push("Start with a short quiz. The coach will update after your first attempts.");
  } else if (accuracy >= 75) {
    messages.push("Your accuracy is solid. Move into mixed practice and exam-style questions.");
  } else {
    messages.push("Focus on accuracy before speed. Review worked examples, then retry the same topic.");
  }

  return messages;
}
