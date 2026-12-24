import { useEffect, useState } from "react";
import {
  Shield, Globe2, Network, Lock, Mail, UserCircle2, ClipboardList,
  GraduationCap, LifeBuoy, Smartphone, Briefcase, MessageCircle,
  ArrowRight, ChevronDown, CheckCircle,
} from "lucide-react";
import { NAVY, ORANGE, NAVY_DARK, ORANGE_HVR, SectionTag, PageHero } from "../shared";

const PHONE_WHATSAPP = "https://wa.me/237657202002";

const CATEGORIES = [
  {
    icon: Globe2,
    title: "Website and Application Security",
    items: [
      "Website security audits and vulnerability assessments",
      "Website malware detection and removal",
      "Protection against website hacking and unauthorized access",
      "WordPress security configuration and hardening",
      "SSL certificate installation and configuration",
      "Website backup and recovery solutions",
      "Web application security testing",
      "Protection against SQL injection and cross-site scripting (XSS)",
    ],
  },
  {
    icon: Network,
    title: "Network and IT Security",
    items: [
      "Network security assessment",
      "Wi-Fi security configuration and protection",
      "Firewall installation and configuration",
      "Router and server security",
      "Secure network access management",
      "Intrusion detection and prevention solutions",
      "Network vulnerability scanning",
    ],
  },
  {
    icon: Lock,
    title: "Data Protection and Privacy",
    items: [
      "Data protection assessments",
      "Secure data storage and backup",
      "Data recovery and restoration support",
      "Access control and permissions management",
      "Data encryption solutions",
      "Confidential business information protection",
      "Data privacy and security awareness",
    ],
  },
  {
    icon: Mail,
    title: "Email and Business Account Security",
    items: [
      "Corporate email security configuration",
      "Business email compromise (BEC) prevention",
      "Anti-phishing protection",
      "Spam and malicious email filtering",
      "Multi-factor authentication (MFA) setup",
      "Google Workspace and Microsoft 365 security configuration",
      "Account recovery assistance and security guidance",
    ],
  },
  {
    icon: UserCircle2,
    title: "Social Media and Digital Identity Protection",
    items: [
      "Facebook, Instagram, TikTok and LinkedIn account security",
      "Social media account protection and hardening",
      "Unauthorized access prevention",
      "Fake account and impersonation reporting assistance",
      "Business page administrator access management",
      "Account recovery support",
      "Facebook hacked account and page recovery",
      "Two-factor authentication configuration",
    ],
  },
  {
    icon: ClipboardList,
    title: "Cybersecurity Audits and Risk Assessment",
    items: [
      "Cybersecurity audits for businesses",
      "IT infrastructure vulnerability assessments",
      "Security risk identification and analysis",
      "Password security assessments",
      "Security policy development",
      "Recommendations for improving organizational cybersecurity",
    ],
  },
  {
    icon: GraduationCap,
    title: "Cybersecurity Training and Awareness",
    items: [
      "Employee cybersecurity awareness training",
      "Phishing and online fraud prevention",
      "Password management training",
      "Safe internet browsing practices",
      "Social engineering awareness",
      "Cybersecurity training for business owners and management teams",
    ],
  },
  {
    icon: LifeBuoy,
    title: "Incident Response and Digital Recovery",
    items: [
      "Initial response to cybersecurity incidents",
      "Malware and ransomware incident assessment",
      "Compromised account investigation and recovery support",
      "Website restoration following security incidents",
      "Security incident documentation",
      "Post-incident security recommendations",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Device and Endpoint Security",
    items: [
      "Computer and laptop security configuration",
      "Antivirus and anti-malware installation",
      "Smartphone security assessments",
      "Protection against malicious applications",
      "Device access control and security settings",
      "Security updates and patch management",
    ],
  },
  {
    icon: Briefcase,
    title: "Cybersecurity Consulting and Compliance",
    items: [
      "Cybersecurity strategy development",
      "IT security policy development",
      "Business cybersecurity risk management",
      "Data protection and privacy advisory",
      "Cybersecurity compliance support",
      "Business continuity and disaster recovery planning",
    ],
  },
];

function CategoryCard({ cat, index, open, onToggle }: { cat: (typeof CATEGORIES)[number]; index: number; open: boolean; onToggle: () => void }) {
  return (
    <div className="border bg-card overflow-hidden" style={{ borderColor: `${NAVY}15` }}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-5 p-6 lg:p-7 text-left transition-colors"
        style={{ background: open ? `${NAVY}06` : "transparent" }}
      >
        <div
          className="w-12 h-12 shrink-0 flex items-center justify-center"
          style={{ background: `${ORANGE}15`, border: `1px solid ${ORANGE}40` }}
        >
          <cat.icon size={20} style={{ color: ORANGE }} />
        </div>
        <div className="flex-1">
          <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'Inter', sans-serif", color: NAVY }}>
            0{index + 1}
          </p>
          <h3 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem" }}>
            {cat.title}
          </h3>
        </div>
        <ChevronDown
          size={20}
          className="shrink-0 transition-transform"
          style={{ color: NAVY, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <div className="px-6 lg:px-7 pb-7 pt-1">
          <ul className="space-y-2.5 sm:columns-2 sm:gap-8">
            {cat.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 break-inside-avoid">
                <CheckCircle size={14} className="mt-0.5 shrink-0" style={{ color: ORANGE }} />
                <span className="text-foreground/80 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function CybersecurityPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Cybersecurity Services in Cameroon | SLIM BIZ";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "SLIM BIZ cybersecurity services in Cameroon: website & application security, network protection, data privacy, email & social account security, audits, staff training, and incident response.";
  }, []);

  return (
    <>
      <PageHero
        tag="Cybersecurity Services"
        title="Protect Your Website, Network, Data & Digital Accounts"
        subtitle="From website audits to staff training and incident response — SLIM BIZ helps businesses and individuals in Cameroon secure what matters most online."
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
            <MessageCircle size={16} /> Book a Free Security Consultation
          </a>
          <a
            href="#categories"
            className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-wide transition-colors w-full sm:w-auto justify-center border"
            style={{ fontFamily: "'Inter', sans-serif", color: NAVY, borderColor: `${NAVY}40` }}
          >
            See All Services <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <SectionTag label="Why Cybersecurity Matters" />
          <h2 className="text-2xl sm:text-3xl text-foreground mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
            A Hacked Website or Account Can Cost You Clients, Revenue and Trust
          </h2>
          <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Businesses and individuals in Cameroon are increasingly targeted by website hacking, phishing, compromised business accounts, and ransomware. SLIM BIZ helps you assess your exposure, close the gaps, and build lasting habits — across your website, network, data, email, social media, and devices — so a single incident does not put your business at risk.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-16 lg:py-24 scroll-mt-20" style={{ background: NAVY_DARK }}>
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-14">
            <SectionTag label="10 Service Areas" />
            <h2 className="text-3xl lg:text-4xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Full Cybersecurity Service Portfolio
            </h2>
            <p className="max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
              Tap a category to see everything included. We scope every engagement to your actual risk and budget — no one-size-fits-all packages.
            </p>
          </div>

          <div className="space-y-4">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard
                key={cat.title}
                cat={cat}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-16">
            <SectionTag label="Why Choose SLIM BIZ" />
            <h2 className="text-3xl lg:text-4xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Practical Security, Not Just Theory
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, text: "Hands-on fixes, not just a report you can't act on" },
              { icon: Lock, text: "Clear, written recommendations before any changes are made" },
              { icon: GraduationCap, text: "Training your team can actually follow" },
              { icon: LifeBuoy, text: "Fast response when something goes wrong" },
            ].map((item) => (
              <div key={item.text} className="flex flex-col items-center text-center p-6 border" style={{ borderColor: `${NAVY}15` }}>
                <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ background: `${NAVY}10`, border: `1px solid ${NAVY}30` }}>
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
            Not Sure Where to Start?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Tell us what you're worried about — a hacked site, a locked-out account, a suspicious email — and we'll tell you honestly what it takes to fix it and prevent it from happening again.
          </p>
          <div className="flex justify-center">
            <a
              href={PHONE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors w-full sm:w-auto justify-center group"
              style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
              onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
            >
              <MessageCircle size={16} /> Message Us on WhatsApp <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
