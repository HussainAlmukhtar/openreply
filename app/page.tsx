import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hmm.",
  description: "There's nothing to see here.",
};

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-zinc-950 px-6">
      <Link
        href="/login"
        aria-label="Admin login"
        className="absolute right-4 top-4 rounded px-3 py-2 text-xs text-zinc-950 transition-colors duration-200 hover:text-zinc-500 focus-visible:text-zinc-500"
      >
        Admin login
      </Link>

      <div className="max-w-md text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          404, sort of
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-zinc-100 sm:text-5xl">
          Are you lost?
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-500">
          There&apos;s nothing to see here. Double-check the link, or just
          turn back — no judgment.
        </p>
      </div>
    </div>
  );
}
