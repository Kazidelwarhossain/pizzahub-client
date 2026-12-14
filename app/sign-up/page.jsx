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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import GoogleButton from "../../components/GoogleButton";

export default function SignUpPage() {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name").trim();
    const email = fd.get("email").trim();
    const password = fd.get("password");
    const image = fd.get("image").trim();
    const businessName = (fd.get("businessName") || "").trim();

    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    if (!/[A-Z]/.test(password)) return toast.error("Password needs an uppercase letter");
    if (!/[a-z]/.test(password)) return toast.error("Password needs a lowercase letter");
    if (role === "vendor" && !businessName) return toast.error("Restaurant name is required for vendors");

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: image || undefined,
      role,
      businessName: role === "vendor" ? businessName : undefined,
    });
    setLoading(false);

    if (error) return toast.error(error.message || "Sign up failed");

    toast.success("Account created successfully!");
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-3xl text-red-600">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
              <p className="text-xs text-muted-foreground">
                Min 6 characters, one uppercase and one lowercase letter.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Profile Image URL (optional)</Label>
              <Input id="image" name="image" type="url" />
            </div>
            <div className="space-y-2">
              <Label>Account Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="vendor">Vendor (Restaurant Owner)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {role === "vendor" && (
              <div className="space-y-2">
                <Label htmlFor="businessName">Restaurant Name</Label>
                <Input id="businessName" name="businessName" />
              </div>
            )}
            <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white">
              {loading ? "Creating..." : "Sign Up"}
            </Button>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              OR
              <span className="h-px flex-1 bg-border" />
            </div>
            <GoogleButton />
            <p className="text-center text-sm">
              Already have an account?{" "}
              <Link href="/sign-in" className="text-red-600 font-medium hover:underline">Sign In</Link>
           
            </p>
          </form>

        </CardContent>
      </Card>
    </section>
  );
}