"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../lib/api";
import StatCard from "../../../components/dashboard/StatCard";
import { Skeleton } from "../../../components/ui/skeleton";

export default function VendorOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/vendor/stats")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load stats");
        setStats(data);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Vendor Overview</h1>
      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !stats ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Total Menu Items" value={stats.totalItems} icon="🍕" />
          <StatCard label="Active Menu Items" value={stats.activeItems} icon="✅" />
          <StatCard label="Pending Customer Orders" value={stats.pendingOrders} icon="⏳" />
          <StatCard label="Accepted Orders" value={stats.acceptedOrders} icon="📦" />
          <StatCard label="Current Plan" value={stats.plan} icon="⭐" />
        </div>
      )}
    </div>
  );
}