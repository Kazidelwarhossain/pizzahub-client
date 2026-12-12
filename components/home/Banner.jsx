"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { btnPrimary } from "../../lib/styles";

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-red-100">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
            🔥 Fresh from local ovens
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
            Hot &amp; Fresh Pizza <span className="text-red-600">Delivered to Your Door</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-gray-700">
            Discover local pizza shops, browse their menus and order your favourite
            slice in just a few clicks.
          </p>
          <div className="mt-8">
            <Link href="/menu" className={`${btnPrimary} px-6 py-3 text-base`}>
              Explore Pizza Menu
            </Link>
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-orange-200/60 blur-2xl md:h-96 md:w-96" />
          <motion.div
            className="relative text-[10rem] md:text-[14rem]"
            animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            🍕
          </motion.div>
        </div>
      </div>
    </section>
  );
}