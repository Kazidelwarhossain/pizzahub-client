"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "../../../lib/auth-client";
import { Skeleton } from "../../../components/ui/skeleton";
import { btnPrimary } from "../../../lib/styles";
import OrderForm from "../../../components/menu/OrderForm";

export default function ItemDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const loggedIn = !!user;

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);
  const [showOrder, setShowOrder] = useState(false);

  useEffect(() => {
    if (isPending) return; // সেশন যাচাই শেষ না হওয়া পর্যন্ত অপেক্ষা (রিলোডে ভুল redirect এড়াতে)
    if (!loggedIn) {
      router.replace(`/sign-in?redirect=/menu/${id}`);
      return;
    }

    setLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu/${id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load item");
        setItem(data);
      })
      .catch((e) => setError(e.message || "Failed to load item"))
      .finally(() => setLoading(false));
  }, [isPending, loggedIn, id, router]);

  if (isPending || (loading && !error)) {
    return (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <Skeleton className="h-96 w-full rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="text-6xl">😕</div>
        <h2 className="mt-3 text-2xl font-bold text-red-700">{error || "Item not found"}</h2>
        <Link href="/menu" className={`${btnPrimary} mt-6`}>Back to Menu</Link>
      </div>
    );
  }

  const vendorName = item.vendor?.businessName || item.vendor?.name || "Local restaurant";

  const orderPanel =
    user.role === "customer" ? (
      <button
        className={`${btnPrimary} w-full py-3 text-base sm:w-auto`}
        onClick={() => setShowOrder(true)}
      >
        Order Now
      </button>
    ) : user.role === "vendor" ? (
      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Vendors cannot place orders.
      </p>
    ) : (
      <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Admins cannot place customer orders.
      </p>
    );

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/menu" className="text-sm text-red-600 hover:underline">← Back to menu</Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={item.images?.[active]}
            alt={item.itemName}
            className="h-80 w-full rounded-2xl object-cover md:h-96"
          />
          {item.images?.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {item.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-lg border-2 ${
                    i === active ? "border-red-600" : "border-transparent"
                  }`}
                >
                  <img src={src} alt={`${item.itemName} ${i + 1}`} className="h-20 w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
            {item.category}
          </span>
          <h1 className="text-3xl font-bold text-red-700 md:text-4xl">{item.itemName}</h1>
          <p className="text-3xl font-bold text-red-600">৳{item.price}</p>
          <p className="leading-relaxed text-muted-foreground">{item.description}</p>
          <p>📍 {item.location}</p>

          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">Sold by</p>
            <p className="flex items-center gap-2 font-semibold">
              🏪 {vendorName}
              {item.vendor?.isPremium && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-black">
                  ★ Premium
                </span>
              )}
            </p>
          </div>

          <div className="mt-2">{orderPanel}</div>
        </div>
      </div>
            {showOrder && <OrderForm item={item} onClose={() => setShowOrder(false)} />}
    </section>
  );
}