"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import StatusBadge from "../../../../components/dashboard/StatusBadge";
import { Skeleton } from "../../../../components/ui/skeleton";

export default function VendorOrders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/vendor/orders");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load orders");
      setOrders(data);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const respond = async (id, status) => {
    const res = await apiFetch(`/vendor/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok) {
      toast.success(`Order ${status}`);
      load();
    } else {
      toast.error(data.message || "Could not update order");
      load();
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Customer Orders</h1>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !orders ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="py-16 text-center">
          <div className="text-6xl">🧾</div>
          <p className="mt-3 text-muted-foreground">No customer orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o._id} className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:flex-row">
              <img src={o.itemImage} alt={o.itemName} className="h-28 w-full rounded-xl object-cover sm:w-36" />
              <div className="flex-1 space-y-1 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold">{o.itemName || "Removed item"}</h3>
                  <StatusBadge status={o.status} />
                </div>
                <p>👤 {o.customerName} ({o.customerEmail})</p>
                <p>📅 Delivery: {o.deliveryDate}</p>
                <p>📍 {o.deliveryAddress}</p>
                {o.message && <p className="text-muted-foreground">💬 {o.message}</p>}
              </div>
              {o.status === "pending" && (
                <div className="flex gap-2 sm:flex-col">
                  <button
                    onClick={() => respond(o._id, "accepted")}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => respond(o._id, "rejected")}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}