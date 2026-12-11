"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import { Skeleton } from "../../components/ui/skeleton";

export default function DashboardRedirect() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/sign-in");
    else router.replace(`/dashboard/${user.role || "customer"}`);
  }, [isPending, user, router]);

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}