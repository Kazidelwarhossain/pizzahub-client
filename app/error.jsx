"use client";
import Link from "next/link";
import { btnPrimary } from "../lib/styles";

export default function GlobalError({ reset }) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl">😕</div>
      <h1 className="mt-4 text-3xl font-bold text-red-700">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">An unexpected error occurred. Please try again.</p>
      <div className="mt-6 flex gap-3">
        <button onClick={() => reset()} className={btnPrimary}>Try again</button>
        <Link href="/" className="rounded-lg border px-4 py-2 text-sm font-semibold">
          Back to Home
        </Link>
      </div>
    </section>
  );
}