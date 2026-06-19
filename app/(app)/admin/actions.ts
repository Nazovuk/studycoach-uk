"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "ADMIN") {
    redirect("/dashboard");
  }
}

export async function createTopic(formData: FormData) {
  await requireAdmin();

  const subjectId = String(formData.get("subjectId"));
  const name = String(formData.get("name"));
  const subject = await prisma.subject.findUnique({ where: { id: subjectId } });

  if (!subject || !name.trim()) {
    return;
  }

  await prisma.topic.create({
    data: {
      subjectId: subject.id,
      qualificationId: subject.qualificationId,
      examBoardId: subject.examBoardId,
      name,
      slug: slugify(name),
      description: String(formData.get("description") ?? ""),
      displayOrder: Number(formData.get("displayOrder") ?? 0)
    }
  });

  revalidatePath("/admin");
  revalidatePath("/subjects");
}

export async function createSubtopic(formData: FormData) {
  await requireAdmin();

  const topicId = String(formData.get("topicId"));
  const name = String(formData.get("name"));
  const topic = await prisma.topic.findUnique({ where: { id: topicId } });

  if (!topic || !name.trim()) {
    return;
  }

  const subtopic = await prisma.subtopic.create({
    data: {
      topicId: topic.id,
      qualificationId: topic.qualificationId,
      examBoardId: topic.examBoardId,
      name,
      slug: slugify(name),
      difficulty: "HIGHER",
      description: String(formData.get("description") ?? ""),
      lessons: {
        create: {
          title: `Understanding ${name}`,
          qualificationId: topic.qualificationId,
          examBoardId: topic.examBoardId,
          content: String(formData.get("lesson") ?? `Introductory lesson for ${name}.`),
          examTips: "Show working, use the stored method, and check the command word.",
          commonMistakes: "Do not skip the definition or formula before answering."
        }
      }
    }
  });

  await prisma.definition.create({
    data: {
      topicId: topic.id,
      subtopicId: subtopic.id,
      term: name,
      meaning: String(formData.get("definition") ?? `${name} key definition.`)
    }
  });

  revalidatePath("/admin");
  revalidatePath("/subjects");
}

export async function createQuestion(formData: FormData) {
  await requireAdmin();

  const subtopicId = String(formData.get("subtopicId"));
  const prompt = String(formData.get("prompt"));
  const answer = String(formData.get("answer"));
  const subtopic = await prisma.subtopic.findUnique({
    where: { id: subtopicId },
    include: { topic: true }
  });

  if (!subtopic || !prompt.trim() || !answer.trim()) {
    return;
  }

  await prisma.question.create({
    data: {
      qualificationId: subtopic.qualificationId,
      examBoardId: subtopic.examBoardId,
      topicId: subtopic.topicId,
      subtopicId: subtopic.id,
      type: "SHORT_ANSWER",
      difficulty: subtopic.difficulty,
      prompt,
      marks: Number(formData.get("marks") ?? 2),
      explanation: String(formData.get("explanation") ?? ""),
      answers: { create: { acceptedAnswer: answer } },
      hints: { create: { content: String(formData.get("hint") ?? "Review the lesson first."), order: 1 } },
      solutions: {
        create: {
          steps: [String(formData.get("solution") ?? answer)],
          finalAnswer: answer
        }
      }
    }
  });

  revalidatePath("/admin");
  revalidatePath("/subjects");
}
