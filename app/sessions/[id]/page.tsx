import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import SessionForm from "@/components/SessionForm";
import { deleteSession, updateSession } from "@/app/actions";

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function toDateInputValue(d: Date) {
  return new Date(d).toISOString().slice(0, 10);
}

export const dynamic = "force-dynamic";

export default async function SessionDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ edit?: string }>;
}) {
  const { id } = await params;
  const { edit } = await searchParams;
  const sessionId = Number(id);

  if (Number.isNaN(sessionId)) notFound();

  const session = await prisma.session.findUnique({
    where: { id: sessionId },
  });

  if (!session) notFound();

  const isEditing = edit === "1";

  const updateSessionWithId = updateSession.bind(null, session.id);
  const deleteSessionWithId = deleteSession.bind(null, session.id);

  return (
    <main>
      <Link href="/" className="text-sm text-neutral-400 hover:text-orange-400">
        ← Back to sessions
      </Link>

      {isEditing ? (
        <>
          <h1 className="text-2xl font-bold mt-3 mb-6">Edit session</h1>
          <SessionForm
            action={updateSessionWithId}
            submitLabel="Save changes"
            defaults={{
              track: session.track,
              date: toDateInputValue(session.date),
              bikeName: session.bikeName,
              weather: session.weather,
              tempC: session.tempC,
              tirePressureFrontPsi: session.tirePressureFrontPsi,
              tirePressureRearPsi: session.tirePressureRearPsi,
              suspensionNotes: session.suspensionNotes,
              bestLapTime: session.bestLapTime,
              fuelMix: session.fuelMix,
              generalNotes: session.generalNotes,
            }}
          />
        </>
      ) : (
        <>
          <div className="flex items-start justify-between mt-3 mb-6">
            <div>
              <h1 className="text-2xl font-bold">{session.track}</h1>
              <p className="text-neutral-400 text-sm mt-1">
                {formatDate(session.date)}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link
                href={`/sessions/${session.id}?edit=1`}
                className="rounded-md border border-neutral-700 hover:border-orange-500 text-sm px-3 py-1.5 transition-colors"
              >
                Edit
              </Link>
              <form action={deleteSessionWithId}>
                <button
                  type="submit"
                  className="rounded-md border border-red-900 text-red-400 hover:bg-red-950 text-sm px-3 py-1.5 transition-colors"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <InfoCard label="Bike" value={session.bikeName} />
            <InfoCard label="Best lap time" value={session.bestLapTime ?? "—"} />
            <InfoCard
              label="Weather"
              value={`${session.weather}${
                session.tempC != null ? ` · ${session.tempC}°C` : ""
              }`}
            />
            <InfoCard label="Fuel / mix" value={session.fuelMix ?? "—"} />
            <InfoCard
              label="Tire pressure (F / R)"
              value={`${session.tirePressureFrontPsi} psi / ${session.tirePressureRearPsi} psi`}
            />
          </div>

          {session.suspensionNotes && (
            <section className="mb-6">
              <h2 className="text-sm font-semibold text-neutral-300 mb-2">
                Suspension notes
              </h2>
              <p className="text-neutral-200 whitespace-pre-wrap text-sm leading-relaxed">
                {session.suspensionNotes}
              </p>
            </section>
          )}

          {session.generalNotes && (
            <section>
              <h2 className="text-sm font-semibold text-neutral-300 mb-2">
                General notes
              </h2>
              <p className="text-neutral-200 whitespace-pre-wrap text-sm leading-relaxed">
                {session.generalNotes}
              </p>
            </section>
          )}
        </>
      )}
    </main>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-3">
      <div className="text-xs text-neutral-500 uppercase tracking-wide">
        {label}
      </div>
      <div className="text-sm mt-1">{value}</div>
    </div>
  );
}
