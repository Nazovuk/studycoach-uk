import { prisma } from "@/lib/prisma";
import { CurriculumGrid } from "@/components/layout/curriculum-grid";
import { fallbackSubjects } from "@/lib/fallback-curriculum";

export default async function ALevelPage() {
  let subjects;

  try {
    subjects = await prisma.subject.findMany({
      where: { qualification: { level: "A_LEVEL" } },
      include: { topics: { include: { subtopics: true }, orderBy: { displayOrder: "asc" } } },
      orderBy: { name: "asc" }
    });
  } catch {
    subjects = fallbackSubjects.filter((subject) => subject.qualification.level === "A_LEVEL");
  }

  return <CurriculumGrid title="A Level" subjects={subjects} />;
}
