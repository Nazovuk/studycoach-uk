# StudyCoach UK

GCSE and A-Level study planning and practice platform built with Next.js and Prisma (`by BizneScope / Nazov Ventures`).

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg) ![Build: Passing](https://img.shields.io/badge/Build-Passing-brightgreen.svg)

## Preview

![StudyCoach UK sign-in screen](./docs/screenshots/login.png)

## Overview

- Organises UK GCSE and A-Level subjects, topics, and subtopics for structured revision.
- Tracks practice attempts and mistake review workflows per learner account.
- Provides authenticated routes (`/dashboard`, `/subjects`, `/gcse`, `/mistakes`, `/coach`) backed by Prisma.

## Architecture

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

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for architecture notes.
