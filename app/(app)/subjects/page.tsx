import { prisma } from "@/lib/prisma";
import { CurriculumGrid } from "@/components/layout/curriculum-grid";
import { fallbackSubjects } from "@/lib/fallback-curriculum";

export default async function SubjectsPage() {
  let subjects;

  try {
    subjects = await prisma.subject.findMany({
      include: { topics: { include: { subtopics: true }, orderBy: { displayOrder: "asc" } } },
      orderBy: { name: "asc" }
    });
  } catch {
    subjects = fallbackSubjects;
  }

  return <CurriculumGrid title="All subjects" subjects={subjects} />;
}
