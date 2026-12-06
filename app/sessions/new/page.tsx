import { createSession } from "@/app/actions";
import Link from "next/link";
import SessionForm from "@/components/SessionForm";

export default function NewSessionPage() {
  return (
    <main>
      <Link href="/" className="text-sm text-neutral-400 hover:text-orange-400">
        ← Back to sessions
      </Link>
      <h1 className="text-2xl font-bold mt-3 mb-6">Log a new track day</h1>
      <SessionForm action={createSession} submitLabel="Save session" />
    </main>
  );
}
