# PitNotes

A small motorcycle track-day session logger. Built as a companion prototype
for [MotoTrackIQ](https://mototrackiq.com) — log tire pressures, suspension
setup, weather, and lap times for every track day, grouped by track.

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack)
- Prisma + SQLite (local dev convention shared with other prototypes)
- Tailwind CSS (default Next.js scaffold styling)

## Data model

`Session`: `id, track, date, bikeName, weather, tempC?, tirePressureFrontPsi,
tirePressureRearPsi, suspensionNotes?, bestLapTime?, fuelMix?, generalNotes?,
createdAt`

## Pages

- `/` — sessions grouped by track, newest first, quick-view cards (date, bike,
  best lap)
- `/sessions/new` — add a session
- `/sessions/[id]` — session detail, with edit (`?edit=1`) and delete

## Run it locally

```bash
npm install
npx prisma migrate deploy
npm run seed      # optional: populate 5 sample sessions across 3 tracks
npm run dev
```

Then open http://localhost:3000.

The SQLite file (`prisma/dev.db`) is gitignored; migrations under
`prisma/migrations/` are committed so `prisma migrate deploy` recreates the
schema from scratch.
