import { useEffect } from "react";
import { Link } from "react-router";
import {
  Megaphone, Palette, Users, Video, ArrowRight, MessageCircle,
  CheckCircle2, ClipboardCheck, CreditCard, GraduationCap, Copy, ArrowLeft,
} from "lucide-react";
import { NAVY, ORANGE, NAVY_DARK, ORANGE_HVR, SectionTag, PageHero } from "../shared";
import { SCHOLARSHIP_CODE, SCHOLARSHIP_DEADLINE_LABEL, isScholarshipActive } from "../scholarship";

const REGISTER_BASE = "/training/register";
const PHONE_WHATSAPP = "https://wa.me/237657202002";

function registerLink(course: string) {
  return `${REGISTER_BASE}?course=${encodeURIComponent(course)}&scholarship=${encodeURIComponent(SCHOLARSHIP_CODE)}`;
}

type CourseOffer = {
  icon: typeof Megaphone;
  displayName: string;
  programmeValue: string; // exact value expected by the registration form
  duration: string;
  regularPrice: string;
};

const COURSES: CourseOffer[] = [
  {
    icon: Megaphone,
    displayName: "Marketing Digital",
    programmeValue: "Digital Marketing",
    duration: "6 mois",
    regularPrice: "500 000 FCFA",
  },
  {
    icon: Palette,
    displayName: "Design Graphique",
    programmeValue: "Graphic Designing",
    duration: "3 mois",
    regularPrice: "150 000 FCFA",
  },
  {
    icon: Users,
    displayName: "Community Management",
    programmeValue: "Community Management",
    duration: "3 mois",
    regularPrice: "100 000 FCFA",
  },
  {
    icon: Video,
    displayName: "Production Vidéo (Audio-Visuel)",
    programmeValue: "Audio-Visual Training",
    duration: "3 mois",
    regularPrice: "200 000 FCFA",
  },
];

const STEPS = [
  {
    num: "01",
    icon: GraduationCap,
    title: "Choisissez votre formation",
    desc: "Marketing Digital, Design Graphique, Community Management ou Production Vidéo.",
  },
  {
    num: "02",
    icon: ClipboardCheck,
    title: "Inscrivez-vous en ligne",
    desc: "Remplissez le formulaire et indiquez le code bourse SLB-DFL27-2027 pour identification.",
  },
  {
    num: "03",
    icon: CreditCard,
    title: "Réglez les frais réduits",
    desc: "10 000 FCFA (inscription) + 50 000 FCFA (formation) = 60 000 FCFA au lieu du tarif normal.",
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "Démarrez votre formation",
    desc: "Rejoignez la prochaine session, en présentiel, en ligne ou en hybride.",
  },
];

function ClosedNotice() {
  useEffect(() => {
    document.title = "Scholarship Closed | SLIM BIZ Digital Academy";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "The SLIM BIZ Digital Future Leaders Scholarship 2027 has closed. Explore our regular training programmes at SLIM BIZ Digital Academy.";
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="min-h-[70vh] flex items-center" style={{ background: NAVY_DARK }}>
      <div className="max-w-2xl mx-auto px-5 lg:px-10 text-center py-32">
        <SectionTag label="SLIM BIZ Digital Academy" />
        <h1 className="text-2xl sm:text-3xl text-white mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
          La Bourse SLIM BIZ Digital Future Leaders Scholarship 2027 Est Terminée
        </h1>
        <p className="text-sm leading-relaxed mb-10" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.6)" }}>
          Cette bourse s'est achevée le {SCHOLARSHIP_DEADLINE_LABEL}. Les candidatures avec le code {SCHOLARSHIP_CODE} ne sont plus acceptées, mais nos formations restent disponibles toute l'année aux tarifs réguliers.
        </p>
        <Link
          to="/training"
          className="inline-flex items-center justify-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors"
          style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
          onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
        >
          <ArrowLeft size={16} /> Voir Nos Formations
        </Link>
      </div>
    </section>
  );
}

export default function ScholarshipPage() {
  const active = isScholarshipActive();

  useEffect(() => {
    if (!active) return;
    document.title = "SLIM BIZ Digital Future Leaders Scholarship 2027 | SLIM BIZ Digital Academy";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Bourse des Jeunes Leaders du Digital 2027 — Formez-vous en Marketing Digital, Design Graphique, Community Management ou Production Vidéo chez SLIM BIZ pour seulement 50 000 FCFA. Code bourse : SLB-DFL27-2027.";
    window.scrollTo(0, 0);
  }, [active]);

  if (!active) return <ClosedNotice />;

  return (
    <>
      <PageHero
        tag="SLIM BIZ Digital Academy · Promotion 2027"
        title="SLIM BIZ DIGITAL FUTURE LEADERS SCHOLARSHIP 2027"
        subtitle="Bourse des Jeunes Leaders du Digital 2027 — Formez-vous en Marketing Digital, Design Graphique, Community Management ou Production Vidéo pour seulement 50 000 FCFA."
      />

      {/* Scholarship code callout */}
      <section className="py-10" style={{ background: NAVY_DARK }}>
        <div className="max-w-3xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 border" style={{ borderColor: `${ORANGE}50`, background: "rgba(255,255,255,0.04)" }}>
            <div className="text-center sm:text-left">
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'Inter', sans-serif", color: ORANGE }}>
                Code Bourse — à indiquer sur le formulaire
              </p>
              <p className="text-2xl text-white tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
                {SCHOLARSHIP_CODE}
              </p>
            </div>
            <a
              href="#formations"
              className="inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-medium tracking-wide transition-colors shrink-0"
              style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
              onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
            >
              <span>Choisir ma formation</span> <ArrowRight size={16} />
            </a>
          </div>
          <p className="text-center sm:text-left text-xs mt-3" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.45)" }}>
            Ce code sert uniquement à identifier les candidatures faites dans le cadre de cette bourse — il doit être renseigné dans le champ "Scholarship / Promo Code" du formulaire d'inscription.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <SectionTag label="À Propos de la Bourse" />
          <h2 className="text-2xl sm:text-3xl text-foreground mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
            Rendre les compétences digitales accessibles à la jeunesse camerounaise
          </h2>
          <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            La SLIM BIZ Digital Future Leaders Scholarship 2027 est une initiative de SLIM BIZ Digital Academy visant à réduire le coût d'accès à une formation professionnelle de qualité pour les étudiants, jeunes diplômés et jeunes professionnels camerounais. Grâce à cette bourse, les frais de formation sont ramenés à un tarif unique de 50 000 FCFA, quelle que soit la formation choisie parmi les quatre proposées ci-dessous.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Cette initiative s'inscrit dans la dynamique nationale de promotion de l'autonomisation de la jeunesse, de l'insertion socio-économique et du développement du capital humain. Elle rejoint les orientations portées par les pouvoirs publics camerounais, notamment à travers le Ministère de la Jeunesse et de l'Éducation Civique (MINJEC), en matière d'encadrement, de participation des jeunes au développement national et de promotion de leur autonomie économique, ainsi que par le Ministère de l'Emploi et de la Formation Professionnelle (MINEFOP), en faveur du renforcement des compétences, de l'employabilité et de l'adéquation entre formation et besoins du marché du travail.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            À travers cette bourse, SLIM BIZ Digital Academy entend apporter sa contribution, en tant qu'acteur privé de la formation et du développement des compétences digitales, à la construction d'une jeunesse camerounaise mieux formée, plus compétitive, entreprenante et capable de saisir les opportunités offertes par l'économie digitale. Car investir dans les compétences de la jeunesse, c'est investir dans l'emploi, l'innovation, l'entrepreneuriat et l'avenir du Cameroun.
          </p>
        </div>
      </section>

      {/* Courses / pricing */}
      <section id="formations" className="py-20 lg:py-24 scroll-mt-20" style={{ background: NAVY_DARK }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-14">
            <SectionTag label="4 Formations au Choix" />
            <h2 className="text-2xl sm:text-3xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Choisissez Une Formation
            </h2>
            <p className="text-sm max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.55)" }}>
              Les candidats choisissent une des quatre formations ci-dessous sur la page d'inscription.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((c) => (
              <div key={c.programmeValue} className="flex flex-col p-6 border" style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}>
                <div className="w-12 h-12 flex items-center justify-center mb-5" style={{ background: `${ORANGE}15`, border: `1px solid ${ORANGE}40` }}>
                  <c.icon size={20} style={{ color: ORANGE }} />
                </div>
                <h3 className="text-white mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem" }}>
                  {c.displayName}
                </h3>
                <p className="text-xs mb-5" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.45)" }}>
                  Durée : {c.duration}
                </p>
                <div className="mt-auto mb-5">
                  <p className="text-xs line-through" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.35)" }}>
                    Tarif normal : {c.regularPrice}
                  </p>
                  <p style={{ fontFamily: "'Playfair Display', serif", color: ORANGE, fontSize: "1.3rem" }}>
                    50 000 FCFA
                  </p>
                  <p className="text-[10px]" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)" }}>
                    + 10 000 FCFA frais d'inscription
                  </p>
                </div>
                <Link
                  to={registerLink(c.programmeValue)}
                  className="inline-flex items-center justify-center gap-2 py-3 text-white text-sm font-medium tracking-wide transition-colors"
                  style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
                >
                  <span>S'inscrire</span> <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-xs mt-10" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)" }}>
            Tarifs normaux issus du catalogue officiel 2026 de SLIM BIZ Digital Academy. Les frais d'inscription (10 000 FCFA) sont les mêmes que pour toute inscription à l'académie et ne sont pas inclus dans le tarif de la formation.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-14">
            <SectionTag label="Comment Ça Marche" />
            <h2 className="text-2xl sm:text-3xl text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              4 Étapes Simples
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
                <h3 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility / important notes */}
      <section className="py-16" style={{ background: NAVY_DARK }}>
        <div className="max-w-4xl mx-auto px-5 lg:px-10">
          <div className="p-8 lg:p-10 border-l-4 flex gap-5" style={{ borderColor: ORANGE, background: "rgba(255,255,255,0.03)" }}>
            <Copy size={26} style={{ color: ORANGE }} className="shrink-0 mt-1" />
            <div>
              <h3 className="text-white mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
                À Savoir Avant de Vous Inscrire
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.7)" }}>
                <li>• La bourse est ouverte aux étudiants, jeunes diplômés et jeunes professionnels camerounais souhaitant se former en Marketing Digital, Design Graphique, Community Management ou Production Vidéo.</li>
                <li>• <strong style={{ color: ORANGE }}>Les candidatures sont ouvertes jusqu'au {SCHOLARSHIP_DEADLINE_LABEL}.</strong> Passé cette date, les inscriptions se font aux tarifs réguliers du catalogue.</li>
                <li>• Un seul code bourse est utilisé pour l'édition 2027 : <strong style={{ color: ORANGE }}>{SCHOLARSHIP_CODE}</strong>. Il doit être renseigné sur le formulaire d'inscription pour que votre dossier soit identifié comme candidature à la bourse.</li>
                <li>• Les frais réduits (50 000 FCFA formation + 10 000 FCFA inscription) s'appliquent à une formation par candidat.</li>
                <li>• L'inscription est soumise à confirmation par l'équipe SLIM BIZ Digital Academy, comme pour toute inscription à l'académie.</li>
                <li>• Les formations sont disponibles en présentiel, en ligne ou en hybride, selon la session.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <h2 className="text-3xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Prêt à Rejoindre la Promotion 2027 ?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Choisissez votre formation ci-dessus, ou contactez-nous directement pour toute question sur la bourse.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#formations"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-white text-sm font-medium tracking-wide transition-colors"
              style={{ background: ORANGE, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = ORANGE_HVR)}
              onMouseLeave={(e) => (e.currentTarget.style.background = ORANGE)}
            >
              <GraduationCap size={16} /> Choisir Ma Formation
            </a>
            <a href={PHONE_WHATSAPP} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-white text-sm border border-white/25 hover:border-white transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <MessageCircle size={16} /> Nous Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
