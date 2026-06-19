"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PREVIEW_COMPLETED_SUBTOPICS_KEY } from "@/components/layout/preview-progress";

type SubjectWithTopics = {
  id: string;
  name: string;
  topics: Array<{
    id: string;
    name: string;
    subtopics: Array<{
      id: string;
      name: string;
    }>;
  }>;
};

export function CurriculumGrid({
  title,
  subjects
}: {
  title: string;
  subjects: SubjectWithTopics[];
}) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    setCompleted(new Set(JSON.parse(localStorage.getItem(PREVIEW_COMPLETED_SUBTOPICS_KEY) ?? "[]")));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Curriculum browser</p>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">
          Internal structured content only. Lessons and quizzes build from this database.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {subjects.map((subject) => (
          <Card key={subject.id}>
            <CardHeader>
              <CardTitle>{subject.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {subject.topics.length === 0 ? (
                <p className="text-sm text-muted-foreground">Content planned for a later phase.</p>
              ) : (
                subject.topics.map((topic) => (
                  <div key={topic.id} className="rounded-md border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-medium">{topic.name}</h2>
                      <Badge>{topic.subtopics.length} subtopics</Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {topic.subtopics.map((subtopic) => (
                        <Button
                          key={subtopic.id}
                          asChild
                          variant="outline"
                          size="sm"
                          className={completed.has(subtopic.id) ? "border-green-300 bg-green-50 text-green-900 hover:bg-green-100" : ""}
                        >
                          <Link href={`/subjects/${subject.id}/topics/${topic.id}/subtopics/${subtopic.id}`}>
                            {completed.has(subtopic.id) ? <CheckCircle2 className="h-4 w-4" /> : null}
                            {subtopic.name}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
