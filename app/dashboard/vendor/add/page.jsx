"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import { uploadImage } from "../../../../lib/upload";
import { CATEGORIES } from "../../../../lib/constants";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { btnPrimary } from "../../../../lib/styles";

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function AddMenuItem() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const itemName = fd.get("itemName").trim();
    const category = fd.get("category");
    const description = fd.get("description").trim();
    const price = Number(fd.get("price"));
    const location = fd.get("location").trim();
    const files = fd.getAll("images").filter((f) => f && f.size > 0);

    if (itemName.length < 3) return toast.error("Item name must be at least 3 characters");
    if (!category) return toast.error("Please choose a category");
    if (description.length < 20) return toast.error("Description must be at least 20 characters");
    if (!Number.isFinite(price) || price <= 0) return toast.error("Price must be a positive number");
    if (!location) return toast.error("Location is required");
    if (files.length === 0) return toast.error("Please upload at least one image");
    if (files.length > 4) return toast.error("You can upload up to 4 images");

    setLoading(true);
    try {
      const images = await Promise.all(files.map(uploadImage));

      const res = await apiFetch("/vendor/menu", {
        method: "POST",
        body: JSON.stringify({ itemName, category, description, price, location, images }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not add item");

      toast.success("Item submitted! It will appear after admin approval.");
      router.push("/dashboard/vendor/menu");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold text-red-700">Add Menu Item</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
        <div className="space-y-2">
          <Label htmlFor="itemName">Item Name</Label>
          <Input id="itemName" name="itemName" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <select id="category" name="category" defaultValue="" required className={fieldClass}>
            <option value="" disabled>Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <textarea id="description" name="description" rows={4} required className={fieldClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Price (৳)</Label>
            <Input id="price" name="price" type="number" min="1" step="1" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location (area / city)</Label>
            <Input id="location" name="location" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="images">Item Images (1 to 4, max 5MB each)</Label>
          <input id="images" name="images" type="file" accept="image/*" multiple required className={fieldClass} />
        </div>
        <button type="submit" disabled={loading} className={`${btnPrimary} w-full disabled:opacity-60`}>
          {loading ? "Uploading & saving..." : "Add Menu Item"}
        </button>
      </form>
    </div>
  );
}