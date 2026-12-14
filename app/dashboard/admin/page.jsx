"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../lib/api";
import StatCard from "../../../components/dashboard/StatCard";
import { BarCard, PieCard } from "../../../components/dashboard/Charts";
import { Skeleton } from "../../../components/ui/skeleton";

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/admin/stats")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load stats");
        setStats(data);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Admin Overview</h1>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !stats ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard label="Registered Users" value={stats.totalUsers} icon="👥" />
            <StatCard label="Total Vendors" value={stats.totalVendors} icon="🏪" />
            <StatCard label="Total Customers" value={stats.totalCustomers} icon="🙋" />
            <StatCard label="Total Menu Items" value={stats.totalMenuItems} icon="🍕" />
            <StatCard label="Pending Menu Items" value={stats.pendingMenuItems} icon="⏳" />
            <StatCard label="Total Transactions" value={stats.totalTransactions} icon="💳" />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <BarCard title="Menu Items by Status" data={stats.itemsByStatus} />
            <PieCard title="Orders by Status" data={stats.ordersByStatus} />
          </div>
        </>
      )}
    </div>
  );
}