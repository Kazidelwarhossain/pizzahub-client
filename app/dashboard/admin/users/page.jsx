"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "../../../../lib/api";
import { Input } from "../../../../components/ui/input";
import { Skeleton } from "../../../../components/ui/skeleton";

const selectClass =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const qs = new URLSearchParams({ search, role });
        const res = await apiFetch(`/admin/users?${qs}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load users");
        setUsers(data);
        setError("");
      } catch (e) {
        setError(e.message);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [search, role, reload]);

  const toggleBlock = async (u) => {
    const res = await apiFetch(`/admin/users/${u._id}/block`, {
      method: "PATCH",
      body: JSON.stringify({ blocked: !u.isBlocked }),
    });
    const data = await res.json();
    if (res.ok) {
      toast.success(u.isBlocked ? "User unblocked" : "User blocked");
      setReload((n) => n + 1);
    } else {
      toast.error(data.message || "Could not update user");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-700">Manage Users</h1>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className={selectClass} value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">All roles</option>
          <option value="customer">Customers</option>
          <option value="vendor">Vendors</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {error ? (
        <p className="text-red-600">{error}</p>
      ) : !users ? (
        <Skeleton className="h-64 w-full rounded-2xl" />
      ) : users.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">No users found.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 dark:bg-neutral-900 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Business</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="px-4 py-3">
                    <p className="font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </td>
                  <td className="px-4 py-3 capitalize">{u.role}</td>
                  <td className="px-4 py-3">{u.businessName || "-"}</td>
                  <td className="px-4 py-3 capitalize">{u.role === "vendor" ? u.subscriptionPlan || "free" : "-"}</td>
                  <td className="px-4 py-3">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        u.isBlocked ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                      }`}
                    >
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {u.role === "admin" ? (
                      <span className="text-xs text-muted-foreground">Protected</span>
                    ) : (
                      <button
                        onClick={() => toggleBlock(u)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                          u.isBlocked ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                        }`}
                      >
                        {u.isBlocked ? "Unblock" : "Block"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}