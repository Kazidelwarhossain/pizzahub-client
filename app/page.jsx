import Link from "next/link";
import Banner from "../components/home/Banner";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import MenuCard from "../components/MenuCard";
import { btnPrimary } from "../lib/styles";

async function getFeatured() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu/featured?limit=8`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

const categories = [
  { name: "Classic Pizzas", icon: "🍕" },
  { name: "Vegetarian Pizzas", icon: "🥦" },
  { name: "Meat Lovers", icon: "🥓" },
  { name: "Specialty / Gourmet Pizzas", icon: "🧀" },
  { name: "Sides & Appetizers", icon: "🥖" },
  { name: "Beverages & Desserts", icon: "🥤" },
];

const reasons = [
  { icon: "🔥", title: "Fresh & Hot", text: "Every pizza is made to order by local kitchens near you." },
  { icon: "🏪", title: "Local Shops", text: "Support neighbourhood restaurants and discover hidden gems." },
  { icon: "🛡️", title: "Verified Menus", text: "Every menu item is reviewed and approved before it goes live." },
  { icon: "📦", title: "Easy Tracking", text: "Place orders and follow their status from your dashboard." },
];

const steps = [
  { no: "1", title: "Browse", text: "Search and filter pizzas by category, price and location." },
  { no: "2", title: "Order", text: "Pick your favourite, choose a delivery date and place the order." },
  { no: "3", title: "Enjoy", text: "The restaurant accepts your order and your pizza arrives hot." },
];

export default async function Home() {
  const featured = await getFeatured();

  return (
    <>
      <Banner />

      {/* Featured Menu Items */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <Reveal>
          <SectionTitle
            title="Featured Menu Items"
            subtitle="Hand-picked favourites from our local pizza shops."
          />
        </Reveal>
        {featured.length === 0 ? (
          <p className="text-center text-muted-foreground">No menu items available right now.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Reveal key={item._id} delay={(i % 4) * 0.08} className="h-full">
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link href="/menu" className={btnPrimary}>View Full Menu</Link>
        </div>
      </section>

      {/* Pizza Categories */}
      <section className="bg-orange-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <Reveal>
            <SectionTitle title="Pizza Categories" subtitle="Explore the menu by what you are craving." />
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06} className="h-full">
                <Link
                  href={`/menu?category=${encodeURIComponent(c.name)}`}
                  className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border bg-card p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="text-4xl">{c.icon}</span>
                  <span className="text-sm font-semibold">{c.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose PizzaHub */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <Reveal>
          <SectionTitle title="Why Choose PizzaHub?" subtitle="Everything you love about pizza night, made simple." />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col items-center rounded-2xl border bg-card p-6 text-center shadow-sm">
                <span className="text-4xl">{r.icon}</span>
                <h3 className="mt-3 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How PizzaHub Works */}
      <section className="bg-orange-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <Reveal>
            <SectionTitle title="How PizzaHub Works" subtitle="Three simple steps to your next meal." />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col items-center rounded-2xl border bg-card p-6 text-center shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                    {s.no}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}