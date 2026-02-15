# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Backend API for an Atomic Habits Tracker application. Users can create habits to track daily, mark them as completed each day, and view contribution graphs similar to GitHub's contribution graph.

## Tech Stack

- **Runtime**: Bun.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Language**: TypeScript

## Commands

```bash
# Development (with hot reload)
bun run dev

# Production
bun run start

# Run database migrations
bun run db:migrate
```

## Project Structure

```
src/
├── config/          # Database and app configuration
├── controllers/     # Request handlers
├── models/          # Database models and queries
├── routes/          # Express route definitions
├── types/           # TypeScript interfaces
├── db/              # Database schema and migrations
├── app.ts           # Express app setup
└── index.ts         # Server entry point
```

## API Endpoints

### Habits
- `GET /api/habits` - Get all habits
- `GET /api/habits/:id` - Get habit by ID
- `POST /api/habits` - Create habit (body: `{name, description?, color?}`)
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit

### Entries
- `GET /api/entries/daily/:date` - Get daily summary (YYYY-MM-DD)
- `GET /api/entries/contributions?startDate=&endDate=` - Get overall contributions
- `GET /api/entries/contributions/:habitId?startDate=&endDate=` - Get habit-specific contributions
- `POST /api/entries/:habitId` - Upsert single entry (body: `{date, completed}`)
- `PUT /api/entries/day/:date` - Update all entries for a day (body: `{entries: [{habitId, completed}]}`)

## Database Setup

1. Create PostgreSQL database: `createdb habit_tracker`
2. Update `.env` with your `DATABASE_URL`
3. Run migrations: `bun run db:migrate`

## Key Concepts

- **Clean Day**: A day where all habits were completed successfully
- **Contribution Graph**: GitHub-style calendar view showing habit completion history
- Each habit has a customizable color for the graph display