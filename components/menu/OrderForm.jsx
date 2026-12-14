"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "../../lib/api";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { btnPrimary } from "../../lib/styles";

const textareaClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function OrderForm({ item, onClose }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const deliveryDate = fd.get("deliveryDate");
    const deliveryAddress = fd.get("deliveryAddress").trim();
    const message = fd.get("message").trim();

    if (!deliveryDate) return toast.error("Please choose a delivery date");
    if (deliveryDate < today) return toast.error("Delivery date cannot be in the past");
    if (deliveryAddress.length < 10) return toast.error("Please enter a complete delivery address");

    setLoading(true);
    try {
      const res = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify({ itemId: item._id, deliveryDate, deliveryAddress, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not place order");

      toast.success("Order placed successfully!");
      router.push("/dashboard/customer/orders");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-background p-6 shadow-xl"
      >
        <h2 className="text-2xl font-bold text-red-700">Place Your Order</h2>
        <div className="rounded-lg bg-orange-50 dark:bg-neutral-900 p-3 text-sm">
          <p className="font-semibold">{item.itemName}</p>
          <p className="text-muted-foreground">
            {item.vendor?.businessName || item.vendor?.name} · ৳{item.price}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="deliveryDate">Delivery Date</Label>
          <Input id="deliveryDate" name="deliveryDate" type="date" min={today} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="deliveryAddress">Delivery Address</Label>
          <textarea id="deliveryAddress" name="deliveryAddress" rows={3} required className={textareaClass} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Additional Message (optional)</Label>
          <textarea id="message" name="message" rows={2} maxLength={300} className={textareaClass} />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-lg border px-4 py-2 text-sm font-semibold">
            Cancel
          </button>
          <button type="submit" disabled={loading} className={`${btnPrimary} flex-1 disabled:opacity-60`}>
            {loading ? "Placing..." : "Confirm Order"}
          </button>
        </div>
      </form>
    </div>
  );
}