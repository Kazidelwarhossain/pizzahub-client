"use client";
import { authClient } from "../../../lib/auth-client";

export default function AdminOverview() {
  const { data: session } = authClient.useSession();

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-red-700">Admin Overview</h1>
      <p className="text-muted-foreground">
        Welcome, {session?.user?.name}! Platform statistics will appear here.
      </p>
    </div>
  );
}