import fs from "node:fs";
import path from "node:path";

export default function ResearchPage() {
  const p = path.join(process.cwd(), "docs", "research.md");
  const md = fs.readFileSync(p, "utf8");

  return (
    <main className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-bold">Research notes</h1>
      <p className="text-muted-foreground">
        Raw notes captured by Moltbot. (Rendered as plain text for now.)
      </p>
      <pre className="whitespace-pre-wrap rounded-lg border p-4 text-sm">
        {md}
      </pre>
    </main>
  );
}
