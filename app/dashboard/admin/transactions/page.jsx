"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../../lib/api";
import StatusBadge from "../../../../components/dashboard/StatusBadge";
import { Skeleton } from "../../../../components/ui/skeleton";

export default function Transactions() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/admin/transactions")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load transactions");
        setList(data);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Transactions</h1>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !list ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : list.length === 0 ? (
        <div className="py-16 text-center">
          <div className="text-6xl">💳</div>
          <p className="mt-3 text-muted-foreground">No transactions yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 dark:bg-neutral-900 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Vendor</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t._id} className="border-t">
                  <td className="px-4 py-3">
                    <p className="font-medium">{t.vendorName}</p>
                    <p className="text-xs text-muted-foreground">{t.vendorEmail}</p>
                  </td>
                  <td className="px-4 py-3 capitalize">{t.plan}</td>
                  <td className="px-4 py-3">
                    {(t.amount / 100).toFixed(2)} {String(t.currency || "").toUpperCase()}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                  <td className="px-4 py-3">{new Date(t.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}