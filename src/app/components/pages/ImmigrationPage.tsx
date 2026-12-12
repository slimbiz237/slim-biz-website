import { useEffect } from "react";
import {
  Briefcase, GraduationCap, Users, ClipboardCheck, FileCheck, Send,
  MessageCircle, ShieldAlert, MapPin, Receipt, Bell, ArrowRight,
} from "lucide-react";
import { NAVY, ORANGE, NAVY_DARK, ORANGE_HVR, SectionTag, PageHero } from "../shared";

const PHONE_WHATSAPP = "https://wa.me/237657202002";

const SERVICES = [
  {
    icon: Briefcase,
    num: "01",
    title: "Work Visa Assistance",
    desc: "We help you understand job requirements, prepare your CV, gather documents, and follow up on your application with our partners in Europe.",
  },
  {
    icon: GraduationCap,
    num: "02",
    title: "Study Abroad Assistance",
    desc: "We help you choose schools, prepare your admission file, and prepare your study visa file.",
  },
  {
    icon: Users,
    num: "03",
    title: "Job Placement Guidance",
    desc: "We connect you with verified partner employers through our international partners and guide you through the process.",
  },
];

const STEPS = [
  {
    num: "01",
    icon: MessageCircle,
    title: "Free Consultation",
    desc: "Tell us your goal, your education, and your experience.",
  },
  {
    num: "02",
    icon: ClipboardCheck,
    title: "Eligibility Check",
    desc: "We tell you honestly if you are eligible or not.",
  },
  {
    num: "03",
    icon: FileCheck,
    title: "Document Preparation",
    desc: "We help you build a complete, clean file.",
  },
  {
    num: "04",
    icon: Send,
    title: "Application & Follow-up",
    desc: "We submit with our partner and update you at each step.",
  },
];

const WHY_US = [
  { icon: MapPin, text: "Based in Yaoundé, you can meet us physically" },
  { icon: Receipt, text: "Clear fees, written before you pay" },
  { icon: FileCheck, text: "Receipt for every payment" },
  { icon: Bell, text: "Updates at every step, no silence" },
];

export default function ImmigrationPage() {
  useEffect(() => {
    document.title = "Immigration Assistance & Work Abroad - Cameroon | SLIM BIZ";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "SLIM BIZ assists clients in Cameroon with information, document preparation, and step-by-step guidance for work and study opportunities in Romania, Europe, and Canada. No false promises. No hidden fees.";
  }, []);

  return (
    <>
      <PageHero
        tag="Immigration Assistance"
        title="Want to Work or Study in Europe & Canada? We Help You Prepare Your Application Correctly."
        subtitle="We assist clients in Cameroon with information, document preparation, and step-by-step guidance for work and study opportunities in Romania, Europe, and Canada. No false promises. No hidden fees."
      />

      {/* CTA buttons under hero */}
      <section className="pb-4 pt-0 bg-background">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col sm:flex-row items-center justify-center gap-4 -mt-4 mb-4">
          <a
            href={PHONE_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors w-full sm:w-auto justify-center"
            style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
            onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
          >
            <MessageCircle size={16} /> Book a Free Consultation on WhatsApp
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-wide transition-colors w-full sm:w-auto justify-center border"
            style={{ fontFamily: "'Inter', sans-serif", color: NAVY, borderColor: `${NAVY}40` }}
          >
            See How It Works <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="Our Services" />
            <h2 className="text-3xl lg:text-4xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              How We Help You Prepare
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.num} className="p-8 border" style={{ borderColor: `${NAVY}15` }}>
                <div
                  className="w-12 h-12 flex items-center justify-center mb-6"
                  style={{ background: `${NAVY}10`, border: `1px solid ${NAVY}30` }}
                >
                  <s.icon size={20} style={{ color: NAVY }} />
                </div>
                <h3 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 lg:py-32" style={{ background: NAVY_DARK }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="How It Works" />
            <h2 className="text-3xl lg:text-4xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              A Clear, Step-by-Step Process
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
            <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px" style={{ background: `${ORANGE}30` }} />
            {STEPS.map((step) => (
              <div key={step.num} className="relative p-6 text-center">
                <div
                  className="w-16 h-16 mx-auto flex items-center justify-center mb-6 relative z-10"
                  style={{ background: NAVY, border: `2px solid ${ORANGE}` }}
                >
                  <span style={{ fontFamily: "'Playfair Display', serif", color: ORANGE }}>{step.num}</span>
                </div>
                <h3 className="text-white mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important disclaimer */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-5 lg:px-10">
          <div className="p-8 lg:p-10 border-l-4 flex gap-5" style={{ borderColor: ORANGE, background: `${ORANGE}08` }}>
            <ShieldAlert size={28} style={{ color: ORANGE }} className="shrink-0 mt-1" />
            <div>
              <h3 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>
                Important — Please Read
              </h3>
              <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                We are an information and assistance agency. We do not issue visas. Final visa decisions are made only by embassies and immigration authorities. We never guarantee 100% visa approval. Anyone who guarantees you a visa is lying to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="Why Choose Us" />
            <h2 className="text-3xl lg:text-4xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Transparent From Start to Finish
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item) => (
              <div key={item.text} className="flex flex-col items-center text-center p-6 border" style={{ borderColor: `${NAVY}15` }}>
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{ background: `${NAVY}10`, border: `1px solid ${NAVY}30` }}
                >
                  <item.icon size={20} style={{ color: NAVY }} />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <h2 className="text-3xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Start?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Send us a message on WhatsApp with: Your Name, Your Country Goal, Your Job / Study Goal.
          </p>
          <div className="flex justify-center">
            <a
              href={PHONE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors w-full sm:w-auto justify-center"
              style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
              onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
            >
              <MessageCircle size={16} /> Message Us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
