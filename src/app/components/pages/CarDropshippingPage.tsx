import { useEffect } from "react";
import {
  Globe2, ShieldCheck, Handshake, Car, Phone, MessageCircle,
  ArrowRight, CheckCircle, MapPin, Clock,
} from "lucide-react";
import { NAVY, ORANGE, NAVY_DARK, ORANGE_HVR, SectionTag, PageHero } from "../shared";
import CarListingCard from "../cars/CarListingCard";
import { EXAMPLE_LISTINGS } from "../cars/exampleListings";

const PHONE_DISPLAY = "+237 657 202 002";
const PHONE_TEL = "tel:+237657202002";
const PHONE_WHATSAPP = "https://wa.me/237657202002";

const PROCESS = [
  {
    num: "01",
    title: "We Source Through Trusted Partners",
    desc: "Our partner dealers in the USA, Dubai, Germany, Japan and China select and purchase vehicles for the Cameroonian market.",
  },
  {
    num: "02",
    title: "Our Partners Ship & Clear Customs",
    desc: "Shipping and customs clearance are handled entirely by our partners before a car ever reaches us — you never deal with paperwork or port procedures.",
  },
  {
    num: "03",
    title: "The Car Arrives With Us in Yaoundé",
    desc: "We only take delivery once a vehicle is fully cleared and physically in Yaoundé — ready to view, inspect, and test drive on the spot.",
  },
  {
    num: "04",
    title: "You Buy Locally, We Settle With Our Partner",
    desc: "You pay us directly in Yaoundé. We then remit the agreed amount back to our partner and keep our commission for the sale.",
  },
];

const MARKETS = [
  {
    icon: Globe2,
    country: "USA",
    note: "A wide range of makes and models, from family SUVs to pickups.",
  },
  {
    icon: Globe2,
    country: "Dubai, UAE",
    note: "Well-maintained vehicles, including premium and luxury marques.",
  },
  {
    icon: Globe2,
    country: "Germany",
    note: "European engineering with a strong reputation for build quality.",
  },
  {
    icon: Globe2,
    country: "Japan",
    note: "Reliable, fuel-efficient vehicles known for durability.",
  },
  {
    icon: Globe2,
    country: "China",
    note: "Modern vehicles, including competitively priced SUVs.",
  },
];

const BENEFITS = [
  {
    icon: Clock,
    title: "No Shipping Wait",
    desc: "The car you view is already in Yaoundé — not on order, not at sea. You see it, you drive it, you take it.",
  },
  {
    icon: ShieldCheck,
    title: "Clearance Already Handled",
    desc: "Our partners manage customs clearance before the vehicle reaches us, so there's no import paperwork for you to chase.",
  },
  {
    icon: Handshake,
    title: "A Local Point of Contact",
    desc: "You deal with SLIM BIZ in Yaoundé for the sale itself — a local team you can call, visit, and hold accountable.",
  },
];

export default function CarDropshippingPage() {
  useEffect(() => {
    document.title = "Car Dropshipping — Import Cars from USA, Dubai, Germany, Japan & China | SLIM BIZ";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "SLIM BIZ sources cars through trusted partners in the USA, Dubai, Germany, Japan and China. Vehicles arrive already cleared in Yaoundé, Cameroon — ready to view and buy locally.";
  }, []);

  return (
    <>
      <PageHero
        tag="Car Dropshipping"
        title="Your Next Car, Sourced Globally. Ready in Yaoundé."
        subtitle="We work with trusted partners across the USA, Dubai, Germany, Japan and China to bring vehicles to Cameroon. By the time you see a car, it's already cleared and sitting in Yaoundé — no shipping wait, no customs guesswork."
      />

      {/* How it works */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="How It Works" />
            <h2 className="text-3xl lg:text-4xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              From Global Partner to Yaoundé Driveway
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              A simple model: our partners handle the sourcing, shipping and clearance abroad. We handle the sale, right here, once the car has landed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
            <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px" style={{ background: `${ORANGE}30` }} />
            {PROCESS.map((step) => (
              <div key={step.num} className="relative p-6 text-center">
                <div
                  className="w-16 h-16 mx-auto flex items-center justify-center mb-6 relative z-10"
                  style={{ background: NAVY, border: `2px solid ${ORANGE}` }}
                >
                  <span style={{ fontFamily: "'Playfair Display', serif", color: ORANGE }}>{step.num}</span>
                </div>
                <h3 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem" }}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Source markets */}
      <section className="py-24 lg:py-32" style={{ background: NAVY_DARK }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="Our Sourcing Markets" />
            <h2 className="text-3xl lg:text-4xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Five Markets, One Local Partner
            </h2>
            <p className="max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
              Our partner network sources vehicles from five countries, each known for a different strength.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MARKETS.map((m) => (
              <div
                key={m.country}
                className="p-6 text-center border transition-colors duration-300"
                style={{ background: NAVY, borderColor: "rgba(255,255,255,0.08)" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${ORANGE}60`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
              >
                <div
                  className="w-12 h-12 mx-auto flex items-center justify-center mb-4"
                  style={{ background: `${ORANGE}20`, border: `1px solid ${ORANGE}60` }}
                >
                  <m.icon size={20} style={{ color: ORANGE }} />
                </div>
                <h3 className="text-white mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>
                  {m.country}
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available vehicles */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-10">
            <SectionTag label="Available Vehicles" />
            <h2 className="text-3xl lg:text-4xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Vehicles Ready to View in Yaoundé
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              Each listing shows the year, sourcing market and key specs. Drag or use the arrows on a photo to look around the vehicle, then reach out directly about any car you're interested in.
            </p>
          </div>

          <div
            className="mb-10 p-4 text-sm text-center max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", background: `${ORANGE}10`, border: `1px solid ${ORANGE}40`, color: NAVY }}
          >
            The listings below are example placeholders showing the format our real inventory will use — not actual current vehicles. Contact us at {PHONE_DISPLAY} for what's genuinely available in Yaoundé right now.
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXAMPLE_LISTINGS.map((car) => (
              <CarListingCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Why buy through SLIM BIZ */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTag label="Why Buy Through SLIM BIZ" />
              <h2 className="text-3xl lg:text-4xl text-foreground mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                The Car Is Already Here Before You Ask About It
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
                Most car imports mean months of waiting on a vehicle you've never seen in person. Because our partners only hand a car over to us once it's cleared and in Yaoundé, you're buying something real — parked, inspectable, and ready.
              </p>
              <div className="space-y-5">
                {BENEFITS.map((b) => (
                  <div key={b.title} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 shrink-0 flex items-center justify-center"
                      style={{ background: `${NAVY}15`, border: `1px solid ${NAVY}40` }}
                    >
                      <b.icon size={18} style={{ color: NAVY }} />
                    </div>
                    <div>
                      <h3 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>
                        {b.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div
                className="w-full overflow-hidden"
                style={{ height: 440, border: `1px solid ${NAVY}20` }}
              >
                <img
                  src="/car-dropshipping-images/jetour-t2-dubai.jpg"
                  alt="SUV sourced through SLIM BIZ's partner network, Dubai"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 p-6 w-60" style={{ background: NAVY }}>
                <p className="text-white text-xs tracking-wide uppercase mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Sourcing countries
                </p>
                <p className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem" }}>5</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct buying in China & Dubai */}
      <section className="py-24 lg:py-32" style={{ background: NAVY_DARK }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className="w-20 h-20 flex items-center justify-center order-last lg:order-first mx-auto lg:mx-0"
              style={{ background: `${ORANGE}15`, border: `1px solid ${ORANGE}50` }}
            >
              <Car size={36} style={{ color: ORANGE }} />
            </div>
            <div>
              <SectionTag label="Buying Directly in China or Dubai" />
              <h2 className="text-3xl lg:text-4xl text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Prefer to Buy It Yourself? We Can Still Help.
              </h2>
              <p className="mb-4 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.65)" }}>
                Beyond our main dropshipping service, SLIM BIZ can also assist clients who want to purchase a vehicle directly in <strong style={{ color: "white" }}>China</strong> or <strong style={{ color: "white" }}>Dubai</strong> — for example, helping you identify and connect with a seller in those markets.
              </p>
              <p className="leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.65)" }}>
                In this arrangement, the car is bought in your name, and <strong style={{ color: "white" }}>you are the one responsible for shipping and customs clearance</strong> once it arrives in Cameroon — unlike our main service, where our partners handle clearance before the car reaches us. Get in touch to discuss whether this option fits what you're looking for.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <MapPin size={22} style={{ color: ORANGE }} className="mx-auto mb-4" />
          <h2 className="text-3xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Looking for a Specific Car?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Call or message us directly to ask about current availability, pricing, and which of our partner markets fits what you're looking for.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors group w-full sm:w-auto justify-center"
              style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
              onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
            >
              <Phone size={16} /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={PHONE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-wide transition-colors group w-full sm:w-auto justify-center border"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "white",
                borderColor: "rgba(255,255,255,0.3)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = ORANGE)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
