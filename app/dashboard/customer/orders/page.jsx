"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import StatusBadge from "../../../../components/dashboard/StatusBadge";
import { Skeleton } from "../../../../components/ui/skeleton";
import OrderTimeline from "../../../../components/dashboard/OrderTimeline";

export default function CustomerOrders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [confirmId, setConfirmId] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/customer/orders");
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

  const cancelOrder = async (id) => {
    const res = await apiFetch(`/customer/orders/${id}/cancel`, { method: "PATCH" });
    const data = await res.json();
    if (res.ok) {
      toast.success("Order cancelled");
      setConfirmId(null);
      load();
    } else {
      toast.error(data.message || "Could not cancel order");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">My Orders</h1>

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
          <p className="mt-3 text-muted-foreground">You have not placed any orders yet.</p>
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
                <p className="text-muted-foreground">🏪 {o.vendorName}</p>
                <p>📅 Delivery: {o.deliveryDate}</p>
                <p>📍 {o.deliveryAddress}</p>
                {o.message && <p className="text-muted-foreground">💬 {o.message}</p>}
                <p className="text-xs text-muted-foreground">
                  Requested on {new Date(o.createdAt).toLocaleDateString()}
                </p>
                <OrderTimeline status={o.status} />
              </div>
              {o.status === "pending" && (
                <div className="flex items-start">
                  {confirmId === o._id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => cancelOrder(o._id)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white"
                      >
                        Yes, cancel
                      </button>
                      <button
                        onClick={() => setConfirmId(null)}
                        className="rounded-lg border px-3 py-2 text-sm"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmId(o._id)}
                      className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}