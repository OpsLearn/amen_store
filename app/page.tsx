import Link from "next/link";
import { MapPin, Clock, Truck } from "lucide-react";
import ReviewsSection from "@/components/ReviewsSection";

const WA_LINK = "https://wa.me/447375406134";

const categories = [
  {
    title: "Fresh Produce & Vegetables",
    description: "Seasonal vegetables and fresh produce sourced directly — ugwu, okra, plantains and more.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
  },
  {
    title: "Spices & Seasonings",
    description: "Essential seasonings — Knorr, Maggi, Dunns River, Tropical Sun, Jumbo, and beyond.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
  },
  {
    title: "Rice & Grains",
    description: "Premium rice, garri, poundo yam, semovita, elubo, pap, and everyday staples.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
        <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
          Serving Derby &amp; the East Midlands
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-[#2D3A2E]">
          Your Home for Authentic<br className="hidden sm:block" /> African &amp; Caribbean Flavours.
        </h1>
        <p className="text-gray-500 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
          Discover fresh ingredients, everyday cultural staples, and the authentic tastes you love — serving Derby, the East Midlands, and the wider UK.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products" className="bg-[#2D3A2E] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1e2a1f] transition-colors">
            Explore Our Aisles
          </Link>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-[#2D3A2E] text-[#2D3A2E] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors"
          >
            Click to Order
          </a>
        </div>
      </section>

      {/* Info Bar */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: <MapPin size={20} />, label: "Location", value: "120 Ashbourne Rd\nDerby DE22 3AG" },
            { icon: <Clock size={20} />, label: "Store Hours", value: "Mon–Sat: 9:00 AM – 8:00 PM\nSun: Closed" },
            { icon: <Truck size={20} />, label: "East Midlands & UK Delivery", value: "Delivering across the East Midlands and UK" },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="text-[#D4A017] mt-0.5">{icon}</span>
              <div>
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-sm text-gray-600 whitespace-pre-line">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Featured Categories</h2>
          <p className="text-gray-500">Explore our carefully curated selection of premium authentic ingredients.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link href="/products" key={cat.title} className="group rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1">{cat.title}</h3>
                <p className="text-sm text-gray-500">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />
    </>
  );
}
