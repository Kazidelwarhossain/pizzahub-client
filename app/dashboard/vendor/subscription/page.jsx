"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import { Skeleton } from "../../../../components/ui/skeleton";
import { btnPrimary } from "../../../../lib/styles";

const rows = [
  ["Active menu items", "Up to 3", "Unlimited"],
  ["Vendor dashboard & order management", "✓", "✓"],
  ["Premium badge", "-", "✓"],
  ["Featured placement on homepage", "-", "✓"],
];

export default function Subscription() {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/vendor/subscription");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load subscription");
      setInfo(data);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const upgrade = async () => {
    setBusy(true);
    try {
      const res = await apiFetch("/vendor/subscription/checkout", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.message || "Could not start checkout");
      window.location.href = data.url;
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  };

  const cancel = async () => {
    setBusy(true);
    try {
      const res = await apiFetch("/vendor/subscription/cancel", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not cancel");
      toast.success(data.message);
      setConfirmCancel(false);
      setTimeout(load, 2500);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };

  const isPremium = info?.plan === "premium";

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold text-red-700">Subscription</h1>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !info ? (
        <Skeleton className="h-64 w-full rounded-2xl" />
      ) : (
        <>
          <div className="mb-6 rounded-2xl border bg-card p-5 shadow-sm">
            <p className="text-sm text-muted-foreground">Current plan</p>
            <p className="flex items-center gap-2 text-2xl font-bold capitalize">
              {info.plan}
              {isPremium && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-black">★ Premium</span>
              )}
            </p>
            {isPremium && info.expiresAt && (
              <p className="mt-1 text-sm text-muted-foreground">
                Active until {new Date(info.expiresAt).toLocaleDateString()}
              </p>
            )}
          </div>

          <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-orange-50 dark:bg-neutral-900 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">Free</th>
                  <th className="px-4 py-3">Premium ($9.99 / month)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([f, a, b]) => (
                  <tr key={f} className="border-t">
                    <td className="px-4 py-3">{f}</td>
                    <td className="px-4 py-3">{a}</td>
                    <td className="px-4 py-3 font-semibold">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            {!isPremium ? (
              <button onClick={upgrade} disabled={busy} className={`${btnPrimary} px-6 py-3 text-base disabled:opacity-60`}>
                {busy ? "Redirecting..." : "Upgrade to Premium"}
              </button>
            ) : info.canCancel ? (
              confirmCancel ? (
                <div className="flex gap-3">
                  <button onClick={cancel} disabled={busy} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                    Yes, cancel subscription
                  </button>
                  <button onClick={() => setConfirmCancel(false)} className="rounded-lg border px-4 py-2 text-sm">
                    Keep Premium
                  </button>
                </div>
              ) : (
                <button onClick={() => setConfirmCancel(true)} className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600">
                  Cancel Subscription
                </button>
              )
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}