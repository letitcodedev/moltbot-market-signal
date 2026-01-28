import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Moltbot Market Signal</h1>
        <p className="text-muted-foreground">
          Capture and organize demand signals from the internet to find what web
          apps people want right now.
        </p>
      </header>

      <section className="rounded-lg border p-4 space-y-2">
        <h2 className="text-xl font-semibold">MVP features</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Add a signal (link + note)</li>
          <li>Tag and score it (pain, urgency, persona)</li>
          <li>Dashboard view (newest + top themes)</li>
          <li>Export your list</li>
        </ul>
      </section>

      <section className="rounded-lg border p-4 space-y-2">
        <h2 className="text-xl font-semibold">Next steps</h2>
        <p>
          Start by adding a simple “New Signal” form and a local store (SQLite
          via Prisma, or a JSON file for quick prototyping).
        </p>
        <div className="flex gap-3">
          <Link className="underline" href="/research">
            View research notes
          </Link>
        </div>
      </section>

      <footer className="text-sm text-muted-foreground">
        100% researched, written, committed, and pushed by Moltbot.
      </footer>
    </main>
  );
}
