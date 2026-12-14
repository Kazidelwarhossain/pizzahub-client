
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "../../../lib/auth-client";
import { uploadImage } from "../../../lib/upload";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Skeleton } from "../../../components/ui/skeleton";
import { btnPrimary } from "../../../lib/styles";

export default function ProfileSettings() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [saving, setSaving] = useState(false);

  if (isPending) {
    return <Skeleton className="h-64 w-full max-w-xl rounded-2xl" />;
  }

  if (!user) {
    return <p className="text-red-600">Please sign in to view your profile.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);

    const name = String(fd.get("name") || "").trim();
    const businessName = String(fd.get("businessName") || "").trim();
    const imageUrl = String(fd.get("image") || "").trim();
    const file = fd.get("imageFile");

    if (name.length < 2) {
      return toast.error("Name must be at least 2 characters");
    }

    if (user.role === "vendor" && !businessName) {
      return toast.error("Restaurant name is required");
    }

    setSaving(true);

    try {
      let image = imageUrl || undefined;

      if (file instanceof File && file.size > 0) {
        image = await uploadImage(file);
      }

      const payload = { name };

      if (image) payload.image = image;

      if (user.role === "vendor") {
        payload.businessName = businessName;
      }

      const { error } = await authClient.updateUser(payload);

      if (error) {
        throw new Error(error.message || "Update failed");
      }

      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="mb-6 text-3xl font-bold text-red-700">
        Profile Settings
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
      >
        <div className="flex items-center gap-4">
          <img
            src={
              user.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`
            }
            alt={user.name}
            className="h-16 w-16 rounded-full object-cover"
          />

          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm capitalize text-muted-foreground">
              {user.role}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            defaultValue={user.name}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email (cannot be changed)</Label>
          <Input
            id="email"
            value={user.email}
            disabled
            readOnly
          />
        </div>

        {user.role === "vendor" && (
          <div className="space-y-2">
            <Label htmlFor="businessName">Restaurant Name</Label>
            <Input
              id="businessName"
              name="businessName"
              defaultValue={user.businessName || ""}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="image">Profile Image URL (optional)</Label>
          <Input
            id="image"
            name="image"
            type="url"
            defaultValue={user.image || ""}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="imageFile">
            Or upload a new image (optional)
          </Label>

          <input
            id="imageFile"
            name="imageFile"
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className={`${btnPrimary} w-full disabled:opacity-60`}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
