import { Suspense } from "react";
import MenuBrowser from "../../components/menu/MenuBrowser";
import SectionTitle from "../../components/SectionTitle";

export const metadata = { title: "Browse Menu | PizzaHub" };

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <SectionTitle
        title="Browse Menu"
        subtitle="Search, filter and sort pizzas from local shops."
      />
      <Suspense fallback={null}>
        <MenuBrowser />
      </Suspense>
    </section>
  );
}