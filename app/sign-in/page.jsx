"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "../../lib/auth-client";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import GoogleButton from "../../components/GoogleButton";
export default function SignInPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
        const redirect = new URLSearchParams(window.location.search).get("redirect");
    router.push(redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/dashboard");
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: fd.get("email").trim(),
      password: fd.get("password"),
    });
    setLoading(false);

    if (error) return toast.error(error.message || "Invalid email or password");

    toast.success("Signed in successfully!");
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-3xl text-red-600">Welcome Back</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white">
              {loading ? "Signing in..." : "Sign In"}
            </Button>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              OR
              <span className="h-px flex-1 bg-border" />
            </div>
            <GoogleButton />
            <p className="text-center text-sm">
              New to PizzaHub?{" "}
              <Link href="/sign-up" className="text-red-600 font-medium hover:underline">Sign Up</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}