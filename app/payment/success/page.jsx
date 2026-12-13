"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../../../lib/auth-client";
import { apiFetch } from "../../../lib/api";
import { btnPrimary } from "../../../lib/styles";

export default function PaymentSuccess() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [state, setState] = useState("checking"); // checking | premium | timeout

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    let stop = false;
    let tries = 0;

    // সার্ভারকে জিজ্ঞেস: webhook কি Premium চালু করেছে?
    const check = async () => {
      if (stop) return;
      try {
        const res = await apiFetch("/vendor/subscription");
        const data = await res.json();
        if (res.ok && data.plan === "premium") {
          setState("premium");
          return;
        }
      } catch {}
      tries += 1;
      if (tries >= 15) {
        setState("timeout");
        return;
      }
      setTimeout(check, 2000);
    };
    check();

    return () => {
      stop = true;
    };
  }, [isPending, session, router]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      {state === "checking" && (
        <>
          <div className="text-6xl">⏳</div>
          <h1 className="mt-4 text-3xl font-bold text-red-700">Confirming your payment...</h1>
          <p className="mt-2 text-muted-foreground">
            Please wait a moment while we verify your payment with Stripe.
          </p>
        </>
      )}
      {state === "premium" && (
        <>
          <div className="text-6xl">🎉</div>
          <h1 className="mt-4 text-3xl font-bold text-green-700">Payment Successful!</h1>
          <p className="mt-2 text-muted-foreground">
            Your Premium subscription is now active. Enjoy unlimited menu items and featured placement.
          </p>
          <Link href="/dashboard/vendor/subscription" className={`${btnPrimary} mt-6`}>
            View Subscription
          </Link>
        </>
      )}
      {state === "timeout" && (
        <>
          <div className="text-6xl">🕒</div>
          <h1 className="mt-4 text-3xl font-bold text-amber-700">Still confirming</h1>
          <p className="mt-2 text-muted-foreground">
            We have not received the payment confirmation yet. Your plan will update automatically once it arrives.
          </p>
          <Link href="/dashboard/vendor/subscription" className={`${btnPrimary} mt-6`}>
            Check Subscription
          </Link>
        </>
      )}
    </section>
  );
}