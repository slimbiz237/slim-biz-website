import { useState, useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router";
import {
  Menu, X, Phone, Mail, MapPin,
  Facebook, Instagram, Linkedin, Globe, ArrowRight, ChevronDown,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/Business_logo-1.jpg";
import { NAVY, ORANGE, NAVY_DARK, ORANGE_HVR, NAVY_MID, SERVICES } from "./shared";
import { LanguageProvider, useLang, type Lang } from "@/app/contexts/LanguageContext";
import CookieConsent from "./CookieConsent";

const NAV_LINKS: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Home",         href: "/" },
  { label: "About",        href: "/about" },
  {
    label: "Services",     href: "/services",
    children: [
      { label: "Car Dropshipping", href: "/car-dropshipping" },
      { label: "Immigration",      href: "/immigration" },
      { label: "Cybersecurity",    href: "/cybersecurity" },
    ],
  },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Pricing",      href: "/pricing" },
  { label: "Training",     href: "/training" },
  { label: "Blog",         href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact",      href: "/contact" },
];

const MOBILE_EXTRA_LINKS = [
  { label: "FAQ",     href: "/faq" },
  { label: "Careers", href: "/careers" },
];

function LangToggle() {
  const { lang, setLang } = useLang();

  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-z]+)/);
    if (match && match[1] && match[1] !== "en") setLang(match[1] as Lang);
  }, []);

  function switchLang(l: Lang) {
    setLang(l);
    const host = location.hostname;
    const domain = host.startsWith("www.") ? host.slice(4) : host;
    if (l === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/; domain=.${domain}`;
    } else {
      document.cookie = `googtrans=/en/${l}; path=/`;
      document.cookie = `googtrans=/en/${l}; path=/; domain=.${domain}`;
    }
    window.location.reload();
  }

  return (
    <div
      className="flex items-center overflow-hidden border border-white/25"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {(["en", "fr"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => switchLang(l)}
          className="px-2.5 py-1.5 text-[10px] font-medium tracking-widest uppercase transition-colors"
          style={{
            background: lang === l ? ORANGE : "transparent",
            color: lang === l ? "#fff" : "rgba(255,255,255,0.6)",
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
       

function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const imgH = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10";
  return (
    <Link to="/" className="flex items-center gap-3 select-none">
      <ImageWithFallback src={logoSrc} alt="SLIM BIZ logo" className={`${imgH} w-auto object-contain`} />
      <div className="text-left">
        <p className="font-bold leading-none tracking-wide" style={{ fontFamily: "'Playfair Display', serif", color: "inherit" }}>SLIM BIZ</p>
        <p className="text-[10px] tracking-[0.25em] uppercase leading-none mt-0.5" style={{ color: ORANGE }}>SARL</p>
      </div>
    </Link>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? `${NAVY_DARK}F5` : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        boxShadow: scrolled ? `0 2px 24px ${NAVY_DARK}30` : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        <div className="text-white"><Logo /></div>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.href} className="relative group">
                <Link
                  to={l.href}
                  className="px-3.5 py-2 text-sm tracking-wide transition-colors duration-200 inline-flex items-center gap-1"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)")}
                >
                  {l.label}
                  <ChevronDown size={13} />
                </Link>
                <div
                  className="absolute left-0 top-full pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-150 z-50"
                >
                  <div
                    className="min-w-[200px] py-2 shadow-xl"
                    style={{ background: NAVY_DARK, border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    {l.children.map((c) => (
                      <Link
                        key={c.href}
                        to={c.href}
                        className="block px-4 py-2.5 text-sm transition-colors"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: isActive(c.href) ? ORANGE : "rgba(255,255,255,0.8)",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = isActive(c.href) ? ORANGE : "rgba(255,255,255,0.8)")}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className="px-3.5 py-2 text-sm tracking-wide transition-colors duration-200"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                onMouseLeave={(e) => (e.currentTarget.style.color = isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)")}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LangToggle />
          <Link
            to="/consultation"
            className="px-5 py-2.5 text-white text-sm font-medium tracking-wide transition-colors duration-200 inline-block"
            style={{ fontFamily: "'Inter', sans-serif", background: ORANGE }}
            onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
            onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
          >
            Free Consultation
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-3">
          <LangToggle />
          <button className="text-white p-1" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div style={{ background: NAVY_DARK }} className="lg:hidden border-t border-white/10">
          {NAV_LINKS.map((l) => (
            <div key={l.href}>
              <Link
                to={l.href}
                className="block w-full text-left px-6 py-3.5 text-sm tracking-wide border-b border-white/5 transition-colors duration-200"
                style={{ fontFamily: "'Inter', sans-serif", color: isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                onMouseLeave={(e) => (e.currentTarget.style.color = isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)")}
              >
                {l.label}
              </Link>
              {l.children?.map((c) => (
                <Link
                  key={c.href}
                  to={c.href}
                  className="block w-full text-left pl-10 pr-6 py-3 text-sm tracking-wide border-b border-white/5 transition-colors duration-200 inline-flex items-center gap-1.5"
                  style={{ fontFamily: "'Inter', sans-serif", color: isActive(c.href) ? ORANGE : "rgba(255,255,255,0.65)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = isActive(c.href) ? ORANGE : "rgba(255,255,255,0.65)")}
                >
                  <span style={{ color: ORANGE }}>&rsaquo;</span>
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
          {MOBILE_EXTRA_LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="block w-full text-left px-6 py-3.5 text-sm tracking-wide border-b border-white/5 transition-colors duration-200"
              style={{ fontFamily: "'Inter', sans-serif", color: isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
              onMouseLeave={(e) => (e.currentTarget.style.color = isActive(l.href) ? ORANGE : "rgba(255,255,255,0.8)")}
            >
              {l.label}
            </Link>
          ))}
          <div className="px-6 py-4">
            <Link
              to="/consultation"
              className="block w-full py-3 text-white text-sm font-medium tracking-wide text-center"
              style={{ fontFamily: "'Inter', sans-serif", background: ORANGE }}
            >
              Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#0A1240", color: "rgba(255,255,255,0.55)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-5 text-white"><Logo size="sm" /></div>
            <p className="text-sm leading-relaxed mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Full-service marketing & advertising agency based in Yaoundé, Cameroun — delivering integrated campaigns across TV, radio, outdoor, digital, and social channels.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook,  href: "https://www.facebook.com/slimbizsarl" },
                { Icon: Linkedin,  href: "https://www.linkedin.com/company/slim-bizllc/" },
                { Icon: Instagram, href: "https://www.instagram.com/slimbizllc/" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center border transition-colors duration-200"
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.color = ORANGE; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = ""; }}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase font-medium mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>Navigation</p>
            <ul className="space-y-3">
              {[
                { label: "Home",              href: "/" },
                { label: "About Us",          href: "/about" },
                { label: "Services",          href: "/services" },
                { label: "Car Dropshipping",  href: "/car-dropshipping", sub: true },
                { label: "Immigration",       href: "/immigration",      sub: true },
                { label: "Portfolio",         href: "/portfolio" },
                { label: "Training Academy",  href: "/training" },
                { label: "Blog",              href: "/blog" },
                { label: "Testimonials",      href: "/testimonials" },
                { label: "FAQ",               href: "/faq" },
                { label: "Careers",           href: "/careers" },
                { label: "Contact",           href: "/contact" },
              ].map((l) => (
                <li key={l.href} className={l.sub ? "pl-4" : undefined}>
                  <Link to={l.href} className="text-sm transition-colors inline-flex items-center gap-1.5"
                    style={{ fontFamily: "'Inter', sans-serif", opacity: l.sub ? 0.75 : 1 }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "")}>
                    {l.sub && <span style={{ color: ORANGE }}>&rsaquo;</span>}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase font-medium mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>Services</p>
            <ul className="space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <Link to="/services" className="text-sm transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "")}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase font-medium mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>Contact</p>
            <div className="space-y-4">
              {[
                { icon: MapPin, text: "Rond Point Express\nYaoundé, Cameroun" },
                { icon: Phone,  text: "+237 657 202 002\n+237 679 965 961" },
                { icon: Mail,   text: "info@slimbizmarketingagency.com" },
                { icon: Globe,  text: "www.slimbizmarketingagency.com" },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex gap-3 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <Icon size={14} className="mt-0.5 shrink-0" style={{ color: ORANGE }} />
                  <span className="whitespace-pre-line">{text}</span>
                </div>
              ))}
              {/* Google Reviews badge */}
              <a href="https://share.google/pnzloYYmIlCC0jjwv" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mt-2 px-3 py-2 border transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = ORANGE)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}>
                <span className="text-[11px] font-bold" style={{ fontFamily: "'Inter', sans-serif", color: "#4285F4" }}>G</span>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill="#E8622A"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <span className="text-white/60 text-[10px]" style={{ fontFamily: "'Inter', sans-serif" }}>Google Reviews</span>
              </a>
            </div>
            <div className="mt-6">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-white text-xs font-medium tracking-wide transition-colors"
                style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
                onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
              >
                Free Consultation <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            © 2026 SLIM BIZ SARL · RC/YAO/2025/B/696 · N° TVA M032517649967A · slimbizmarketingagency.com. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Cookie Policy", href: "/cookie-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
            ].map((l) => (
              <Link key={l.label} to={l.href} className="transition-colors"
                onMouseEnter={(e) => (e.currentTarget.style.color = ORANGE)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}>{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a href="https://wa.me/237657202002" target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group" title="Chat on WhatsApp">
      <span
        className="hidden sm:inline-block px-4 py-2.5 bg-white text-sm shadow-lg whitespace-nowrap transition-transform group-hover:scale-105"
        style={{ fontFamily: "'Inter', sans-serif", color: "#111B21", borderRadius: "8px" }}
      >
        Any Question?
      </span>
      <span
        className="w-14 h-14 shrink-0 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
        style={{ background: "#25D366" }}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true">
          <path d="M16.004 3C9.374 3 4 8.374 4 15.004c0 2.472.72 4.864 2.08 6.912L4 29l7.26-2.038a11.94 11.94 0 0 0 4.744.977h.005c6.63 0 12.004-5.374 12.004-12.005C28.013 8.374 22.638 3 16.004 3zm0 21.86h-.004a9.86 9.86 0 0 1-5.024-1.376l-.36-.214-3.73 1.048 1.023-3.692-.235-.38a9.84 9.84 0 0 1-1.51-5.244c0-5.442 4.418-9.86 9.844-9.86 2.63 0 5.102 1.027 6.963 2.89a9.78 9.78 0 0 1 2.883 6.97c0 5.442-4.428 9.858-9.85 9.858zm5.4-7.386c-.296-.148-1.75-.863-2.022-.962-.272-.1-.47-.148-.667.148s-.765.962-.938 1.16c-.173.198-.346.223-.642.075-.296-.149-1.25-.46-2.38-1.47-.879-.784-1.473-1.753-1.646-2.05-.173-.297-.018-.457.13-.605.134-.133.297-.347.445-.52.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.52-.075-.149-.667-1.61-.914-2.205-.241-.58-.486-.502-.667-.511-.173-.009-.371-.011-.569-.011-.198 0-.52.074-.792.372-.272.298-1.04 1.016-1.04 2.478s1.065 2.874 1.213 3.072c.148.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.625.711.226 1.358.194 1.869.118.57-.085 1.75-.716 1.997-1.407.247-.692.247-1.285.173-1.409-.074-.124-.272-.198-.569-.347z"/>
        </svg>
      </span>
    </a>
  );
}

function LayoutInner() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}

export default function Layout() {
  return (
    <LanguageProvider>
      <LayoutInner />
    </LanguageProvider>
  );
}
