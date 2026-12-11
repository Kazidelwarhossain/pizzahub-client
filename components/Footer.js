import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-16 bg-red-900 text-orange-50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-2xl font-bold">🍕 PizzaHub</h2>
          <p className="mt-3 text-sm opacity-90">
            Discover local pizza shops, browse menus and order hot, fresh pizza
            delivered to your door.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/menu" className="hover:underline">Browse Menu</Link></li>
            <li><Link href="/sign-in" className="hover:underline">Sign In</Link></li>
            <li><Link href="/sign-up" className="hover:underline">Sign Up</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>Email: support@pizzahub.com</li>
            <li>Phone: +880 1700-000000</li>
            <li>Address: Gazipur, Dhaka, Bangladesh</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Follow Us</h3>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full bg-white/10 p-3 hover:bg-white/20"><FaFacebookF /></a>
            <a href="#" aria-label="X" className="rounded-full bg-white/10 p-3 hover:bg-white/20"><FaXTwitter /></a>
            <a href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-3 hover:bg-white/20"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn" className="rounded-full bg-white/10 p-3 hover:bg-white/20"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-sm opacity-90">
        © 2026 PizzaHub. All rights reserved.
      </div>
    </footer>
  );
}