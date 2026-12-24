# StudyCoach UK

![StudyCoach UK sign-in screen](./docs/screenshots/login.png)

StudyCoach UK is a mobile-first GCSE and A-Level study platform for a Year 9 UK student preparing for GCSE Maths, Triple Science, and later A-Level Maths, Biology, Chemistry, and Physics.

Phase 1 is implemented: project setup, protected layout, authentication, database schema, and a scalable GCSE AQA seed bank foundation.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- NextAuth credential authentication
- Prisma ORM
- PostgreSQL or Supabase Postgres
- Vercel-ready

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL` to a local PostgreSQL, Supabase, Neon, or Vercel Postgres connection string.

4. Set `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

5. Run migrations and seed data:

```bash
npm run prisma:migrate -- --name init
npm run db:seed
```

6. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Seed Accounts

- Admin: `admin@studycoach.uk` / `StudyCoach123!`
- Student: `student@studycoach.uk` / `StudyCoach123!`

## Seed Content

The seed script creates GCSE AQA coverage scaffolding for Maths and Triple Science:

- Maths: Number, Algebra, Ratio, Geometry, Probability, Statistics
- Biology: Cell Biology, Organisation, Infection and Response, Bioenergetics, Homeostasis and Response, Inheritance Variation and Evolution, Ecology
- Chemistry: Atomic Structure, Periodic Table, Bonding, Quantitative Chemistry, Chemical Changes, Energy Changes, Rates and Equilibrium, Organic Chemistry, Chemical Analysis, Chemistry of the Atmosphere, Using Resources
- Physics: Energy, Electricity, Particle Model, Atomic Structure, Forces, Waves, Magnetism and Electromagnetism, Space Physics

The seed script creates a high-volume starter bank across detailed subtopics with 40 practice questions per subtopic. Each top-level topic therefore starts with hundreds of questions plus lessons, formulas, definitions, worked examples, YouTube search links, hints, answers, and solutions.

This is still a content foundation, not the ceiling. Production content should replace generic scaffold prompts with reviewed, exam-board-specific authored questions, examples, tests, and misconceptions. The schema and admin area are designed for that scale.

## Vercel Deployment

1. Create a PostgreSQL database using Supabase, Neon, or Vercel Postgres.
2. Add these environment variables in Vercel:

```text
DATABASE_URL
NEXTAUTH_URL=https://your-vercel-domain.vercel.app
NEXTAUTH_SECRET
OPENAI_API_KEY=optional
```

3. Deploy the project to Vercel.
4. Run production migrations:

```bash
npm run prisma:deploy
```

5. Seed production only when you intentionally want starter content:

```bash
npm run db:seed
```

## Security Notes

- Passwords are hashed with bcrypt.
- Authenticated app routes are protected server-side.
- Admin content routes check the `ADMIN` role.
- Students can study and answer questions, but content editing is reserved for admins.

## Current Pages

- `/login`
- `/register`
- `/dashboard`
- `/gcse`
- `/a-level`
- `/subjects`
- `/admin`

## Next Phases

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the full build plan.
