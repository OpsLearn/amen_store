"use client";
import { MapPin, Phone, Clock, Loader2 } from "lucide-react";
import { useState } from "react";
import ReviewsSection from "@/components/ReviewsSection";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkoawwzw";
const WA_LINK = "https://wa.me/447375406134";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        const json = await res.json();
        setErrorMsg(json?.errors?.[0]?.message ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">Get in Touch</h1>
          <p className="text-gray-500 max-w-xl">
            Whether you&apos;re looking for a specific ingredient, have a wholesale enquiry, or just want to say hello — we&apos;re here for you. Visit our Derby store or drop us a message.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Store Details */}
          <div className="space-y-5">
            <div className="border border-gray-100 rounded-2xl p-8 space-y-6">
              <h2 className="font-bold text-lg">Store Details</h2>
              <div className="flex items-start gap-3">
                <MapPin className="text-[#D4A017] mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm font-semibold">Address</p>
                  <p className="text-sm text-gray-500">120 Ashbourne Rd</p>
                  <p className="text-sm text-gray-500">Derby DE22 3AG</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-[#D4A017] mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm font-semibold">Phone / WhatsApp</p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#25D366] font-medium flex items-center gap-1.5 hover:underline mt-0.5"
                  >
                    Click to Order
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-[#D4A017] mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm font-semibold">Opening Hours</p>
                  <p className="text-sm text-gray-500">Mon–Sat: 9am – 8pm</p>
                  <p className="text-sm text-gray-500">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Order */}
            <a
              href={`${WA_LINK}?text=${encodeURIComponent("Hi! I'd like to place an order or make an enquiry.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-medium py-3.5 rounded-xl hover:bg-[#1ebe59] transition-colors"
            >
              Click to Order
            </a>
          </div>

          {/* Contact Form */}
          <div className="border border-gray-100 rounded-2xl p-8">
            <h2 className="font-bold text-xl mb-1">Submit Feedback</h2>
            <p className="text-sm text-gray-500 mb-6">Help us grow — please submit feedback using the form below.</p>

            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <p className="font-semibold text-green-700">Message sent!</p>
                <p className="text-sm text-green-600 mt-1">We&apos;ll get back to you as soon as possible.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-sm text-green-700 underline hover:no-underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium block mb-1.5">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Kwame Osei"
                      required
                      disabled={status === "submitting"}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2D3A2E] focus:border-transparent disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium block mb-1.5">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="kwame@example.com"
                      required
                      disabled={status === "submitting"}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2D3A2E] focus:border-transparent disabled:opacity-60"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium block mb-1.5">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you today?"
                    required
                    rows={6}
                    disabled={status === "submitting"}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2D3A2E] focus:border-transparent resize-none disabled:opacity-60"
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="bg-[#2D3A2E] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#1e2a1f] transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Submit Feedback
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                          <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mx-6 mb-6 rounded-2xl overflow-hidden h-80 bg-gray-100 relative">
        <iframe
          title="Amen African Store Location"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2405.0!2d-1.497!3d52.922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDU1JzE5LjIiTiAxwrAyOSc0OS4yIlc!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
        />
        <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-md px-4 py-2.5 flex items-center gap-3">
          <div className="w-9 h-9 bg-gray-200 rounded-lg flex items-center justify-center">
            <MapPin size={16} className="text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-semibold">Amen African Store</p>
            <p className="text-xs text-gray-500">Derby, UK</p>
          </div>
        </div>
      </section>

      <ReviewsSection />
    </>
  );
}
