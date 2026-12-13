"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../../lib/auth-client";
import { btnPrimary } from "../../../lib/styles";

export default function PaymentCancel() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) router.replace("/sign-in");
  }, [isPending, session, router]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl">😕</div>
      <h1 className="mt-4 text-3xl font-bold text-red-700">Payment Cancelled</h1>
      <p className="mt-2 text-muted-foreground">
        No charge was made. You can upgrade to Premium any time from your dashboard.
      </p>
      <Link href="/dashboard/vendor/subscription" className={`${btnPrimary} mt-6`}>
        Back to Subscription
      </Link>
    </section>
  );
}