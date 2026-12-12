"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../../auth";
import StatCard from "../../../components/dashboard/StatCard";
import { Skeleton } from "../../../components/ui/skeleton";

export default function CustomerOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/customer/stats")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load stats");
        setStats(data);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Customer Overview</h1>
      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !stats ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Orders" value={stats.total} icon="🧾" />
          <StatCard label="Pending" value={stats.pending} icon="⏳" />
          <StatCard label="Accepted" value={stats.accepted} icon="✅" />
          <StatCard label="Rejected" value={stats.rejected} icon="❌" />
        </div>
      )}
    </div>
  );
}