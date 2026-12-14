"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import { CATEGORIES } from "../../../../lib/constants";
import StatusBadge from "../../../../components/dashboard/StatusBadge";
import { Input } from "../../../../components/ui/input";
import { Skeleton } from "../../../../components/ui/skeleton";

const selectClass =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function ManageMenuItems() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const qs = new URLSearchParams({ search, category, status });
        const res = await apiFetch(`/admin/menu?${qs}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load items");
        setItems(data);
        setError("");
      } catch (e) {
        setError(e.message);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [search, category, status, reload]);

  const setItemStatus = async (id, newStatus) => {
    const res = await apiFetch(`/admin/menu/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: newStatus }),
    });
    const data = await res.json();
    if (res.ok) {
      toast.success(`Item ${newStatus}`);
      setReload((n) => n + 1);
    } else {
      toast.error(data.message || "Could not update item");
    }
  };

  const remove = async (id) => {
    const res = await apiFetch(`/admin/menu/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      toast.success("Item deleted");
      setConfirmId(null);
      setReload((n) => n + 1);
    } else {
      toast.error(data.message || "Could not delete item");
    }
  };

  const btn = "rounded-lg px-3 py-1.5 text-xs font-semibold text-white";

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Manage Menu Items</h1>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Input placeholder="Search by item name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !items ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">No menu items found.</p>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it._id} className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:flex-row">
              <img src={it.images?.[0]} alt={it.itemName} className="h-24 w-full rounded-xl object-cover sm:w-32" />
              <div className="flex-1 space-y-1 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold">{it.itemName}</h3>
                  <StatusBadge status={it.status} />
                </div>
                <p className="text-muted-foreground">{it.category} · ৳{it.price}</p>
                <p>🏪 {it.vendorName || "Unknown vendor"}</p>
                <p>📍 {it.location}</p>
              </div>
              <div className="flex flex-wrap items-start gap-2 sm:w-44 sm:flex-col">
                {it.status !== "approved" && (
                  <button onClick={() => setItemStatus(it._id, "approved")} className={`${btn} bg-green-600 hover:bg-green-700`}>
                    Approve
                  </button>
                )}
                {it.status !== "rejected" && (
                  <button onClick={() => setItemStatus(it._id, "rejected")} className={`${btn} bg-red-600 hover:bg-red-700`}>
                    Reject
                  </button>
                )}
                {it.status === "approved" && (
                  <button onClick={() => setItemStatus(it._id, "inactive")} className={`${btn} bg-gray-600 hover:bg-gray-700`}>
                    Set Inactive
                  </button>
                )}
                {confirmId === it._id ? (
                  <div className="flex gap-2">
                    <button onClick={() => remove(it._id)} className={`${btn} bg-red-700`}>Yes, delete</button>
                    <button onClick={() => setConfirmId(null)} className="rounded-lg border px-3 py-1.5 text-xs">Keep</button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmId(it._id)} className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600">
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}