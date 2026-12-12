"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import { Skeleton } from "../../components/ui/skeleton";

const NAV = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: "📊" },
    { href: "/dashboard/customer/orders", label: "My Orders", icon: "🧾" },
    { href: "/dashboard/profile", label: "Profile Settings", icon: "⚙️" },
  ],
  vendor: [
    { href: "/dashboard/vendor", label: "Overview", icon: "📊" },
    { href: "/dashboard/vendor/menu", label: "My Menu Items", icon: "🍕" },
    { href: "/dashboard/vendor/add", label: "Add Menu Item", icon: "➕" },
    { href: "/dashboard/vendor/orders", label: "Customer Orders", icon: "🧾" },
    { href: "/dashboard/vendor/subscription", label: "Subscription", icon: "⭐" },
    { href: "/dashboard/profile", label: "Profile Settings", icon: "⚙️" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: "📊" },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: "👥" },
    { href: "/dashboard/admin/menu", label: "Manage Menu Items", icon: "🍕" },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: "💳" },
  ],
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = user?.role || "customer";

  const match = pathname.match(/^\/dashboard\/(customer|vendor|admin)(\/|$)/);
  const wrongRole = !!match && match[1] !== role;

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/sign-in");
    else if (wrongRole) router.replace(`/dashboard/${role}`);
  }, [isPending, user, wrongRole, role, router]);

  if (isPending || !user || wrongRole) {
    return (
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-10">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (user.isBlocked) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="text-6xl">🚫</div>
        <h2 className="mt-3 text-2xl font-bold text-red-700">Your account is blocked</h2>
        <p className="mt-2 text-muted-foreground">
          Please contact support if you think this is a mistake.
        </p>
      </div>
    );
  }

  const links = NAV[role] || NAV.customer;

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-64 md:shrink-0">
        <div className="rounded-2xl border bg-card p-3 shadow-sm md:sticky md:top-24">
          <div className="mb-3 hidden px-2 md:block">
            <p className="font-semibold">{user.name}</p>
            <p className="text-xs capitalize text-muted-foreground">{role} dashboard</p>
          </div>
          <nav className="flex gap-1 overflow-x-auto md:flex-col">
            {links.map((l) => {
                           const isRoot = l.href.split("/").length <= 3;
              const active = isRoot
                ? pathname === l.href
                : pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active ? "bg-red-600 text-white" : "hover:bg-red-50"
                  }`}
                >
                  <span>{l.icon}</span>
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}