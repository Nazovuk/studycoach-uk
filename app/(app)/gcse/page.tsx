import { prisma } from "@/lib/prisma";
import { CurriculumGrid } from "@/components/layout/curriculum-grid";
import { fallbackSubjects } from "@/lib/fallback-curriculum";

export default async function GcsePage() {
  let subjects;

  try {
    subjects = await prisma.subject.findMany({
      where: { qualification: { level: "GCSE" } },
      include: { topics: { include: { subtopics: true }, orderBy: { displayOrder: "asc" } } },
      orderBy: { name: "asc" }
    });
  } catch {
    subjects = fallbackSubjects.filter((subject) => subject.qualification.level === "GCSE");
  }

  return <CurriculumGrid title="GCSE" subjects={subjects} />;
}
