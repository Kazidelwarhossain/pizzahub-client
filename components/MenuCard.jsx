import Link from "next/link";
import { btnPrimary } from "../lib/styles";

export default function MenuCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-lg">
      <div className="relative">
        <img
          src={item.images?.[0]}
          alt={item.itemName}
          className="h-48 w-full object-cover"
        />
        {item.vendor?.isPremium && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-black">
            ★ Premium
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
          {item.category}
        </span>
        <h3 className="text-lg font-semibold">{item.itemName}</h3>
        <p className="text-sm text-muted-foreground">📍 {item.location}</p>
        <p className="text-sm text-muted-foreground">
          🏪 {item.vendor?.businessName || item.vendor?.name || "Local restaurant"}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xl font-bold text-red-600">৳{item.price}</span>
          <Link href={`/menu/${item._id}`} className={btnPrimary}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}