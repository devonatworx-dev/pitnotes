import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function HomePage() {
  const sessions = await prisma.session.findMany({
    orderBy: { date: "desc" },
  });

  const byTrack = new Map<string, typeof sessions>();
  for (const s of sessions) {
    const list = byTrack.get(s.track) ?? [];
    list.push(s);
    byTrack.set(s.track, list);
  }

  // Order tracks by their most recent session date, newest first.
  const tracks = Array.from(byTrack.keys()).sort((a, b) => {
    const aLatest = byTrack.get(a)![0].date.getTime();
    const bLatest = byTrack.get(b)![0].date.getTime();
    return bLatest - aLatest;
  });

  return (
    <main>
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">🏍️ PitNotes</h1>
          <p className="text-neutral-400 text-sm mt-1">
            Track-day session logbook — tire pressures, suspension, lap times.
          </p>
        </div>
        <Link
          href="/sessions/new"
          className="shrink-0 rounded-md bg-orange-500 hover:bg-orange-400 text-black font-semibold text-sm px-4 py-2 transition-colors"
        >
          + New Session
        </Link>
      </header>

      {tracks.length === 0 && (
        <div className="rounded-lg border border-neutral-800 p-8 text-center text-neutral-400">
          No sessions logged yet.{" "}
          <Link href="/sessions/new" className="text-orange-400 underline">
            Add your first one
          </Link>
          .
        </div>
      )}

      <div className="space-y-10">
        {tracks.map((track) => (
          <section key={track}>
            <h2 className="text-lg font-semibold border-b border-neutral-800 pb-2 mb-3">
              {track}
              <span className="text-neutral-500 font-normal text-sm ml-2">
                {byTrack.get(track)!.length} session
                {byTrack.get(track)!.length === 1 ? "" : "s"}
              </span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {byTrack.get(track)!.map((s) => (
                <Link
                  key={s.id}
                  href={`/sessions/${s.id}`}
                  className="block rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 hover:border-orange-500/60 hover:bg-neutral-900 transition-colors"
                >
                  <div className="flex items-center justify-between text-sm text-neutral-400 mb-1">
                    <span>{formatDate(s.date)}</span>
                    {s.bestLapTime && (
                      <span className="font-mono text-orange-400">
                        {s.bestLapTime}
                      </span>
                    )}
                  </div>
                  <div className="font-medium">{s.bikeName}</div>
                  <div className="text-sm text-neutral-400 mt-1">
                    {s.weather}
                    {s.tempC != null ? ` · ${s.tempC}°C` : ""}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
