"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import MenuCard from "../MenuCard";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";
import { btnPrimary } from "../../lib/styles";

const CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const selectClass =
  "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-red-300";

export default function MenuBrowser() {
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") || "");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState(params.get("category") || "");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const [debounced, setDebounced] = useState({ search, location });
  const [data, setData] = useState({ items: [], total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  // টাইপ করা শেষ হলে (০.৪ সেকেন্ড পর) সার্চ চালু
  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced({ search, location });
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search, location]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    const qs = new URLSearchParams({
      search: debounced.search,
      location: debounced.location,
      category,
      sort,
      page: String(page),
      limit: "12",
    });

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu?${qs}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("failed");
        return res.json();
      })
      .then(setData)
      .catch((e) => {
        if (e.name !== "AbortError") setError("Could not load the menu. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [debounced, category, sort, page, reload]);

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("");
    setSort("newest");
    setPage(1);
  };

  return (
    <>
      <div className="mb-8 grid gap-3 rounded-2xl border bg-card p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <Input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Input
          placeholder="Filter by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select
          className={selectClass}
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          className={selectClass}
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-48 w-full rounded-2xl" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-red-600">{error}</p>
          <button className={btnPrimary} onClick={() => setReload((n) => n + 1)}>
            Try Again
          </button>
        </div>
      ) : data.items.length === 0 ? (
        <div className="py-16 text-center">
          <div className="text-6xl">🍕</div>
          <h3 className="mt-3 text-xl font-semibold">No menu items found</h3>
          <p className="mt-1 text-muted-foreground">Try a different search or filter.</p>
          <button className={`${btnPrimary} mt-5`} onClick={resetFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">{data.total} item(s) found</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.items.map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>

          {data.pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span className="text-sm">
                Page {data.page} of {data.pages}
              </span>
              <button
                className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
                disabled={page >= data.pages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}