# StudyCoach UK

**GCSE and A-Level study planning and practice platform**

A structured UK curriculum revision app built with Next.js App Router, NextAuth, and Prisma. Organises subjects, topics, practice attempts, and mistake reviews per learner account.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)

## Preview

![StudyCoach UK sign-in screen](./docs/screenshots/login.png)

## Features

- **Curriculum Hierarchy** - Structured UK GCSE and A-Level subjects, topics, and subtopics
- **Practice & Attempt Tracking** - Authenticated routes for logging attempts and reviewing mistakes (`/mistakes`)
- **Study Coach View** - Dedicated `/coach` and `/dashboard` workflows per learner account
- **Database Schema** - Prisma ORM models with seed scripts and Docker Compose support

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend / Server | Next.js App Router, React, TypeScript, Tailwind CSS |
| Auth | NextAuth |
| Database / ORM | Prisma |
| Containers | Docker Compose |

## Project Structure

```text
studycoach-uk/
├── app/            # Next.js App Router pages and API routes
├── components/     # Reusable UI components
├── lib/            # Auth, database, and domain helpers
├── prisma/         # Prisma schema, migrations, and seed script
├── scripts/        # Curriculum audit utilities
└── docs/           # Architecture docs and screenshots
```

```mermaid
flowchart LR
  UI["Next.js App Router"] --> Auth["NextAuth Session Layer"]
  UI --> Prisma["Prisma ORM & Database"]
  UI --> Coach["Study Coach & Attempt Review"]
```

## Quick Start

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run build
```

## License

MIT — see [LICENSE](./LICENSE).
