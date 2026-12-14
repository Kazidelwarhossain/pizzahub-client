"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "../lib/auth-client";

export default function GoogleButton({ label = "Continue with Google" }) {
  const [loading, setLoading] = useState(false);

  const go = async () => {
    setLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
    if (error) {
      toast.error(error.message || "Google sign in failed");
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={go}
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-orange-50 disabled:opacity-60"
    >
      <FcGoogle size={20} />
      {loading ? "Redirecting..." : label}
    </button>
  );
}