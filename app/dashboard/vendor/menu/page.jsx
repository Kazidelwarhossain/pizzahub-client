"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import { uploadImage } from "../../../../lib/upload";
import { CATEGORIES } from "../../../../lib/constants";
import StatusBadge from "../../../../components/dashboard/StatusBadge";
import { Skeleton } from "../../../../components/ui/skeleton";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { btnPrimary } from "../../../../lib/styles";

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function MyMenuItems() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/vendor/menu");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load items");
      setItems(data);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggle = async (item) => {
    const res = await apiFetch(`/vendor/menu/${item._id}/availability`, { method: "PATCH" });
    const data = await res.json();
    if (res.ok) {
      toast.success(data.status === "inactive" ? "Item marked unavailable" : "Item is available again");
      load();
    } else {
      toast.error(data.message || "Could not update availability");
    }
  };

  const remove = async (id) => {
    const res = await apiFetch(`/vendor/menu/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      toast.success("Item deleted");
      setConfirmId(null);
      load();
    } else {
      toast.error(data.message || "Could not delete item");
    }
  };

  const save = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const price = Number(fd.get("price"));
    const files = fd.getAll("images").filter((f) => f && f.size > 0);

    if (fd.get("itemName").trim().length < 3) return toast.error("Item name must be at least 3 characters");
    if (fd.get("description").trim().length < 20) return toast.error("Description must be at least 20 characters");
    if (!Number.isFinite(price) || price <= 0) return toast.error("Price must be a positive number");
    if (files.length > 4) return toast.error("You can upload up to 4 images");

    setSaving(true);
    try {
      const images = files.length ? await Promise.all(files.map(uploadImage)) : editing.images;
      const res = await apiFetch(`/vendor/menu/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify({
          itemName: fd.get("itemName").trim(),
          category: fd.get("category"),
          description: fd.get("description").trim(),
          price,
          location: fd.get("location").trim(),
          images,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      toast.success("Item updated");
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-red-700">My Menu Items</h1>
        <Link href="/dashboard/vendor/add" className={btnPrimary}>+ Add Item</Link>
      </div>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !items ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center">
          <div className="text-6xl">🍕</div>
          <p className="mt-3 text-muted-foreground">You have not added any menu items yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it._id} className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:flex-row">
              <img src={it.images?.[0]} alt={it.itemName} className="h-28 w-full rounded-xl object-cover sm:w-36" />
              <div className="flex-1 space-y-1 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold">{it.itemName}</h3>
                  <StatusBadge status={it.status} />
                </div>
                <p className="text-muted-foreground">{it.category}</p>
                <p className="font-semibold text-red-600">৳{it.price}</p>
                <p>📍 {it.location}</p>
                {it.status === "pending" && (
                  <p className="text-xs text-amber-700">Waiting for admin approval</p>
                )}
                {it.status === "rejected" && (
                  <p className="text-xs text-red-700">Rejected by admin. Customers cannot see this item.</p>
                )}
              </div>
              <div className="flex flex-wrap gap-2 sm:w-40 sm:flex-col">
                <button onClick={() => setEditing(it)} className="rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-orange-50">
                  Update
                </button>
                <button
                  onClick={() => toggle(it)}
                  disabled={it.status === "rejected"}
                  className="rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-orange-50 disabled:opacity-40"
                >
                  {it.status === "inactive" ? "Make Available" : "Make Unavailable"}
                </button>
                {confirmId === it._id ? (
                  <div className="flex gap-2">
                    <button onClick={() => remove(it._id)} className="flex-1 rounded-lg bg-red-600 px-2 py-2 text-xs font-semibold text-white">
                      Yes, delete
                    </button>
                    <button onClick={() => setConfirmId(null)} className="flex-1 rounded-lg border px-2 py-2 text-xs">
                      Keep
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmId(it._id)} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-600">
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={save} className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-background p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-red-700">Update Menu Item</h2>
            <div className="space-y-2">
              <Label>Item Name</Label>
              <Input name="itemName" defaultValue={editing.itemName} required />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <select name="category" defaultValue={editing.category} className={fieldClass}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <textarea name="description" rows={3} defaultValue={editing.description} required className={fieldClass} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Price (৳)</Label>
                <Input name="price" type="number" min="1" defaultValue={editing.price} required />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input name="location" defaultValue={editing.location} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Replace Images (optional, 1 to 4)</Label>
              <input name="images" type="file" accept="image/*" multiple className={fieldClass} />
              <p className="text-xs text-muted-foreground">Leave empty to keep the current images.</p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setEditing(null)} className="flex-1 rounded-lg border px-4 py-2 text-sm font-semibold">
                Cancel
              </button>
              <button type="submit" disabled={saving} className={`${btnPrimary} flex-1 disabled:opacity-60`}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}