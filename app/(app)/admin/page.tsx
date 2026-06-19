import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createQuestion, createSubtopic, createTopic } from "./actions";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  let subjects: any[] = [];
  let topics: any[] = [];
  let subtopics: any[] = [];
  let databaseAvailable = true;

  try {
    subjects = await prisma.subject.findMany({ orderBy: { name: "asc" } });
    topics = await prisma.topic.findMany({
      include: { subject: true },
      orderBy: [{ subject: { name: "asc" } }, { displayOrder: "asc" }]
    });
    subtopics = await prisma.subtopic.findMany({
      include: { topic: { include: { subject: true } } },
      orderBy: { name: "asc" },
      take: 500
    });
  } catch {
    databaseAvailable = false;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Admin</p>
        <h1 className="text-3xl font-semibold tracking-tight">Content manager</h1>
        <p className="mt-2 text-muted-foreground">Admin is for curated curriculum editing: topics, subtopics, lessons, formulas, definitions, worked examples, questions, hints and solutions.</p>
      </div>

      {!databaseAvailable ? (
        <Card>
          <CardHeader><CardTitle>Database required</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Admin editing writes to PostgreSQL/Supabase. Add a production DATABASE_URL and run the Prisma seed before using this manager.
          </CardContent>
        </Card>
      ) : null}

      <div className={databaseAvailable ? "grid gap-4 xl:grid-cols-3" : "hidden"}>
        <Card>
          <CardHeader><CardTitle>Add topic</CardTitle></CardHeader>
          <CardContent>
            <form action={createTopic} className="space-y-3">
              <Label>Subject</Label>
              <select name="subjectId" className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
              <Label>Name</Label>
              <Input name="name" required />
              <Label>Description</Label>
              <Input name="description" />
              <Label>Display order</Label>
              <Input name="displayOrder" type="number" defaultValue="0" />
              <Button className="w-full">Create topic</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Add subtopic and lesson</CardTitle></CardHeader>
          <CardContent>
            <form action={createSubtopic} className="space-y-3">
              <Label>Topic</Label>
              <select name="topicId" className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.subject.name}: {topic.name}</option>)}
              </select>
              <Label>Name</Label>
              <Input name="name" required />
              <Label>Description</Label>
              <Input name="description" />
              <Label>Lesson</Label>
              <Input name="lesson" />
              <Label>Definition</Label>
              <Input name="definition" />
              <Button className="w-full">Create subtopic</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Add question</CardTitle></CardHeader>
          <CardContent>
            <form action={createQuestion} className="space-y-3">
              <Label>Subtopic</Label>
              <select name="subtopicId" className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                {subtopics.map((subtopic) => (
                  <option key={subtopic.id} value={subtopic.id}>
                    {subtopic.topic.subject.name}: {subtopic.name}
                  </option>
                ))}
              </select>
              <Label>Prompt</Label>
              <Input name="prompt" required />
              <Label>Answer</Label>
              <Input name="answer" required />
              <Label>Hint</Label>
              <Input name="hint" />
              <Label>Solution</Label>
              <Input name="solution" />
              <Label>Marks</Label>
              <Input name="marks" type="number" defaultValue="2" />
              <Button className="w-full">Create question</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
