import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Cookie } from "lucide-react";
import { NAVY_DARK, ORANGE, ORANGE_HVR } from "./shared";

const STORAGE_KEY = "slimbiz_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // localStorage unavailable (private mode, etc.) — just skip the banner.
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] px-5 py-5"
      style={{ background: NAVY_DARK, borderTop: "1px solid rgba(255,255,255,0.1)" }}
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie size={20} className="shrink-0 mt-0.5" style={{ color: ORANGE }} />
          <p className="text-sm text-white/75" style={{ fontFamily: "'Inter', sans-serif" }}>
            We use a cookie to remember your language choice (FR/EN) when you use the toggle above. We don't use advertising or analytics cookies.{" "}
            <Link to="/cookie-policy" className="underline underline-offset-2 hover:text-white">
              Learn more
            </Link>
            .
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => choose("declined")}
            className="px-4 py-2.5 text-xs font-medium tracking-wide uppercase border border-white/25 text-white/70 hover:text-white hover:border-white/50 transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Decline
          </button>
          <button
            onClick={() => choose("accepted")}
            className="px-5 py-2.5 text-xs font-medium tracking-wide uppercase text-white transition-colors"
            style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
            onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
