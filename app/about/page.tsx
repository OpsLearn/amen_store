import { ShieldCheck, Users, Leaf } from "lucide-react";
import ReviewsSection from "@/components/ReviewsSection";

const WA_LINK = "https://wa.me/447375406134";

const values = [
  {
    icon: <ShieldCheck size={24} />,
    title: "Authenticity",
    description:
      "Sourcing genuine ingredients and products directly from trusted suppliers to ensure you get the real taste of African and Caribbean cuisine — at affordable rates.",
  },
  {
    icon: <Users size={24} />,
    title: "Community",
    description:
      "Creating a welcoming space where cultures meet, stories are shared, and everyone — from Derby to the wider East Midlands — feels a comforting sense of belonging.",
  },
  {
    icon: <Leaf size={24} />,
    title: "Freshness",
    description:
      "Dedicated to maintaining the highest standards of quality. Our produce and grocery are always fresh, ensuring your meals are vibrant and full of flavour.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Bringing the Taste of Home to You.
          </h1>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            Reach out to us for your wholesale and retail orders. Amen African Store is dedicated to providing communities across Derby, the East Midlands, and the wider UK with authentic, high-quality grocery, rich spices, and vibrant ingredients that celebrate our shared heritage.
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold text-base hover:bg-[#1ebe59] transition-colors"
          >
            Click to Order
          </a>
        </div>
        <div className="rounded-2xl overflow-hidden h-96">
          <img
            src="/interior.jpeg"
            alt="Amen African Store interior"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Core Values</h2>
            <p className="text-gray-500">The pillars that guide our commitment to our communities and beyond.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 bg-[#D4A017]/10 text-[#D4A017] rounded-xl flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-2xl overflow-hidden h-80">
          <img
            src="/exterior 2.png"
            alt="Amen African Store — front of store"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Amen African Store was founded on a simple belief: everyone deserves access to the comforting tastes of home, no matter where they live. We are proud to be the go-to destination for communities across Derby and the East Midlands seeking authentic African and Caribbean grocery.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            We work directly with trusted suppliers across Africa and the Caribbean to bring you the finest spices, freshest produce, and highest-quality staples — all at affordable rates. Every product on our shelves is a testament to our commitment to authenticity and quality.
          </p>
          <div className="grid grid-cols-2 gap-4 text-center">
            {[
              { stat: "Derby", label: "& the East Midlands" },
              { stat: "UK-Wide", label: "Delivery Available" },
            ].map(({ stat, label }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-4">
                <p className="text-xl font-bold text-[#2D3A2E]">{stat}</p>
                <p className="text-xs text-gray-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />
    </>
  );
}
