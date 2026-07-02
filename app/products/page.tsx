import Image from "next/image";
import ReviewsSection from "@/components/ReviewsSection";
import products from "@/data/products";

const WA_NUMBER = "447375406134";

const categoryMeta: Record<string, { label: string; description: string }> = {
  "fresh-produce": {
    label: "Vegetable & Fresh Produce",
    description: "Freshly sourced vegetables and produce — plantains, okra, ugwu, yam, and more.",
  },
  spices: {
    label: "Sauces, Spices & Seasonings",
    description: "Authentic seasonings including Knorr, Maggi, Dunns River, Tropical Sun, Jumbo Jollof, and more.",
  },
  grains: {
    label: "Flours & Poundo / Rice & Grains",
    description: "Premium rice, garri, poundo yam, semovita, elubo, pap, beans, and everyday staples.",
  },
  snacks: {
    label: "Snacks & Confectionery",
    description: "Chin chin, plantain chips, nuts, milk, Milo, Golden Morn, Titus sardine, and more.",
  },
  "meat-fish": {
    label: "Dry Fish & Meat / Frozen Meat, Fish & Poultry",
    description: "Stockfish, smoked fish, dried crayfish, ponmo, and quality frozen meats.",
  },
  drinks: {
    label: "Beverages & Cereals / Drinks",
    description: "Refreshing tropical juices, energy drinks, coconut water, and more.",
  },
  "cooking-oil": {
    label: "Cooking Oil",
    description: "Palm oil, vegetable oil, groundnut oil, coconut oil — all your cooking essentials.",
  },
  "indomie-pasta": {
    label: "Noodles & Pasta",
    description: "Instant noodles, spaghetti, macaroni, and pasta varieties.",
  },
  pantry: {
    label: "Pantry",
    description: "Tomato paste, egusi, ogbono, locust beans, canned goods, and everyday pantry staples.",
  },
  bakery: {
    label: "Bakery",
    description: "Freshly baked Agege bread, coconut bread, rock buns, meat pies, and more.",
  },
};

const categoryOrder = [
  "fresh-produce",
  "spices",
  "grains",
  "cooking-oil",
  "indomie-pasta",
  "snacks",
  "meat-fish",
  "drinks",
  "pantry",
] as const;

function waLink(productName: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi! I'd like to order: ${productName}`)}`;
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function ProductsPage() {
  const grouped = products.reduce<Record<string, typeof products>>((acc, p) => {
    acc[p.category] = acc[p.category] ?? [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">Explore Our Aisles</h1>
          <p className="text-gray-500 max-w-xl">
            From vibrant spices to staple grains, discover the rich heritage of African and Caribbean grocery carefully curated for your modern kitchen.
          </p>
        </div>

        {categoryOrder.map((cat) => {
          const items = grouped[cat];
          if (!items?.length) return null;
          const meta = categoryMeta[cat];
          return (
            <section key={cat} className="mb-16">
              <div className="mb-5">
                <h2 className="text-2xl font-bold">{meta.label}</h2>
                <p className="text-sm text-gray-500 mt-1">{meta.description}</p>
              </div>

              {/* 4-up image grid for the section */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {items.map((product) => (
                  <div key={product.id} className="rounded-xl overflow-hidden border border-gray-100">
                    <div className="relative h-44 sm:h-52 bg-gray-50 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className={`object-cover ${!product.inStock ? "opacity-50" : ""}`}
                        unoptimized
                      />
                      {product.badge && (
                        <span className="absolute top-2 left-2 bg-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm z-10">
                          {product.badge}
                        </span>
                      )}
                      {product.inStock === false && (
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <span className="text-xs font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border">
                            Out of stock
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="font-semibold text-sm leading-tight p-3">{product.name}</p>
                  </div>
                ))}
              </div>

              {/* One order button per section */}
              <a
                href={waLink(meta.label)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto bg-[#25D366] text-white font-bold text-base px-8 py-3.5 rounded-xl hover:bg-[#1ebe59] transition-colors"
              >
                Click to Order
              </a>
            </section>
          );
        })}
      </div>

      <ReviewsSection />
    </>
  );
}
