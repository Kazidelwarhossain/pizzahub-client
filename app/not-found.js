import Link from "next/link";
import { btnPrimary } from "../lib/styles";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="text-7xl">🍕</div>
      <h1 className="mt-4 text-4xl font-bold text-red-700">404 - Page Not Found</h1>
      <p className="mt-3 text-muted-foreground">
        Oops! This slice seems to be missing. The page you are looking for does not exist.
      </p>
      <Link href="/" className={`${btnPrimary} mt-6`}>
        Back to Home
      </Link>
    </section>
  );
}