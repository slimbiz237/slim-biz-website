import { NAVY, PageHero } from "../shared";

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageProps {
  tag: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

/**
 * Shared presentational layout for simple legal/policy pages (Privacy, Cookies, Terms).
 * Each page sets its own document.title / meta description directly (not here), so the
 * static SEO generator (which scans each page file for literal assignments) can find them.
 */
export default function LegalPage({ tag, title, subtitle, lastUpdated, sections }: LegalPageProps) {
  return (
    <>
      <PageHero tag={tag} title={title} subtitle={subtitle} />
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-3xl mx-auto px-5 lg:px-10">
          <p className="text-xs tracking-[0.2em] uppercase mb-12" style={{ fontFamily: "'Inter', sans-serif", color: NAVY }}>
            Last updated: {lastUpdated}
          </p>
          <div className="space-y-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-xl text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {s.heading}
                </h2>
                <div className="space-y-3">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
