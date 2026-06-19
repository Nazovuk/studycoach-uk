# StudyCoach UK Architecture

StudyCoach UK is a structured curriculum platform with an AI-ready coaching layer. The database is the source of truth for exam-board content; AI features must retrieve stored lessons, definitions, worked examples, questions, hints, and solutions before generating explanations.

## Product Areas

- Dashboard: recommendations, readiness scores, streaks, recent attempts, weak and strong topics.
- Curriculum browser: GCSE/A-Level, exam board, subject, topic, subtopic, lesson.
- Quiz engine: question rendering, hint use, answer submission, solutions, scoring.
- Mistake log: repeated misconceptions, correction notes, retry scheduling.
- Performance analytics: subject/topic/subtopic accuracy, time spent, hint usage.
- Study Coach: rules-based feedback first, optional AI explanations later.
- Admin Content Manager: role-protected editing for curriculum content.

## Data Model

The Prisma schema uses explicit tables for:

- `users`, `student_profiles`
- `qualifications`, `exam_boards`, `subjects`, `topics`, `subtopics`
- `lessons`, `formulas`, `definitions`, `worked_examples`
- `questions`, `question_options`, `answers`, `hints`, `solutions`, `youtube_links`
- `attempts`, `mistake_logs`, `performance_summaries`, `study_recommendations`

Authentication uses credential sign-in with hashed passwords and role checks. The `ADMIN` role is required for content management.

## AI Boundary

AI is optional and should only act on stored context. Future AI endpoints should:

1. Load curriculum content by qualification, exam board, subject, topic, and subtopic.
2. Pass that context into the prompt.
3. Refuse or qualify exam-board-specific answers when context is missing.
4. Store generated revision plans as recommendations, not curriculum truth.

## Folder Structure

```text
app/
  (auth)/              Login and registration screens
  (app)/               Authenticated app screens
  api/                 Auth and app API routes
components/
  layout/              App shell and product components
  ui/                  shadcn-style primitives
lib/
  auth.ts              NextAuth configuration
  prisma.ts            Prisma client
prisma/
  schema.prisma        Database schema
  seed.ts              GCSE AQA starter data
docs/
  ARCHITECTURE.md      Product and technical architecture
```

## Development Plan

### Phase 1: Foundation

- Next.js App Router, TypeScript, Tailwind CSS.
- shadcn-compatible UI primitives.
- Credential authentication with student/admin roles.
- Prisma schema for all required tables.
- GCSE AQA seed bank foundation and initial accounts.
- Content model sized for full-spec coverage with hundreds of authored questions, examples, tests, hints, and misconceptions per topic.

### Phase 2: Curriculum Browser

- Drill down from qualification to subject, topic, subtopic, and lesson.
- Lesson pages for content, formulas, definitions, examples, YouTube links, common mistakes, and exam tips.
- Expand seed data into full official specification coverage using internally stored, reviewed content rather than live scraping.

### Phase 3: Quiz Engine

- Render all question types.
- Hint reveal, answer submission, solution reveal.
- Attempt logging with time spent and hint usage.

### Phase 4: Dashboard And Analytics

- Aggregate attempts into performance summaries.
- Show readiness scores, weak/strong topics, recent scores, streaks, and progress bars.

### Phase 5: Mistake Log And Recommendations

- Create mistake logs from incorrect attempts.
- Rules-based recommendations such as repeat in 48 hours or formula recall practice.

### Phase 6: Admin Content Manager

- Admin-only CRUD for curriculum entities and question content.
- Validation to keep exam-board-specific facts in the database.

### Phase 7: Optional AI Tutor Layer

- Simpler explanations, similar question generation, wrong-answer explanations, weekly summaries, and revision plans using stored curriculum context.
