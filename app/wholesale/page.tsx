import { Mail, Phone, Package } from "lucide-react";

const WA_LINK = "https://wa.me/447375406134";
const EMAIL = "sales@amenafrican.store";
const PHONE = "+44 7375 406134";

export default function WholesalePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#2D3A2E] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
            Wholesale &amp; Retail Supply
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Partner with Amen African Store
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Competitive prices. Reliable supply. Authentic African &amp; Caribbean grocery — delivered to your door.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Interested in becoming a wholesale partner or need retail supply from Amen African Store? Please email{" "}
            <a href={`mailto:${EMAIL}`} className="text-[#2D3A2E] font-semibold underline hover:text-[#D4A017] transition-colors">
              {EMAIL}
            </a>{" "}
            with your company name and details to receive our highly competitive price list.
          </p>

          {/* Contact cards */}
          <div className="flex flex-col gap-4 mb-8">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-xl px-6 py-4 hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 bg-[#2D3A2E] rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Email Us</p>
                <p className="font-semibold text-[#2D3A2E]">{EMAIL}</p>
              </div>
            </a>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-xl px-6 py-4 hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">WhatsApp / Phone</p>
                <p className="font-semibold text-[#2D3A2E]">{PHONE}</p>
              </div>
            </a>
          </div>

          <a
            href={`mailto:${EMAIL}?subject=Wholesale Enquiry&body=Company name:%0ADetails:`}
            className="inline-flex items-center gap-2 bg-[#2D3A2E] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1e2a1f] transition-colors w-full sm:w-auto justify-center"
          >
            <Mail size={20} />
            Email for Price List
          </a>
        </div>

        {/* Indomie image */}
        <div className="rounded-2xl overflow-hidden">
          <img
            src="/wholesale-indomie.jpeg"
            alt="Amen African Store wholesale stock"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: <Package size={24} />,
                title: "Bulk Supply",
                description: "Large quantity orders for restaurants, caterers, and retail shops across the UK.",
              },
              {
                icon: <Mail size={24} />,
                title: "Competitive Pricing",
                description: "Wholesale rates that give your business the edge. Request our full price list by email.",
              },
              {
                icon: <Phone size={24} />,
                title: "Reliable Delivery",
                description: "Serving Derby, the East Midlands, and nationwide — on time, every time.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 bg-[#D4A017]/10 text-[#D4A017] rounded-xl flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
