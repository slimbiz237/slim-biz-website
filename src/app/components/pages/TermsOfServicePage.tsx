import { useEffect } from "react";
import LegalPage from "./LegalPage";

export default function TermsOfServicePage() {
  useEffect(() => {
    document.title = "Terms of Service | SLIM BIZ Marketing Agency";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "Terms of Service for slimbizmarketingagency.com and for services provided by SLIM BIZ Marketing Agency, Yaoundé, Cameroon.";
  }, []);

  return (
    <LegalPage
      tag="Legal"
      title="Terms of Service"
      subtitle="The terms that apply to using slimbizmarketingagency.com and engaging SLIM BIZ's services."
      lastUpdated="December 31, 2026"
      sections={[
        {
          heading: "About these terms",
          body: [
            "These Terms of Service apply to your use of slimbizmarketingagency.com, operated by SLIM BIZ SARL, Rond Point Express, Yaoundé, Cameroon. By using this site, you agree to these terms. They are general terms for using the website and don't replace a specific written agreement, quote, or contract we may provide for an individual service, training, or project — where one exists, that document governs.",
          ],
        },
        {
          heading: "Use of this website",
          body: [
            "You agree to use this site only for lawful purposes, and not to attempt to interfere with its normal operation, security, or availability.",
          ],
        },
        {
          heading: "Content and intellectual property",
          body: [
            "The text, images, logos, and other content on this site belong to SLIM BIZ SARL or are used with permission, unless otherwise stated. You may not reproduce or redistribute this content for commercial purposes without our written consent.",
          ],
        },
        {
          heading: "Services, pricing, and training",
          body: [
            "Prices, course details, and offers published on this site (including on the Training and Scholarship pages) are accurate as of their publication date but may change. Where a specific quote or registration confirms different terms, those terms apply.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "This site may link to third-party websites or services (such as social media platforms or WhatsApp). We are not responsible for the content or practices of those third parties.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "This website and its content are provided \"as is.\" To the extent permitted by law, SLIM BIZ SARL is not liable for indirect or incidental damages arising from your use of this site.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of Cameroon.",
          ],
        },
        {
          heading: "Contact us",
          body: [
            "Questions about these terms can be sent to info@slimbizmarketingagency.com or +237 657 202 002.",
          ],
        },
      ]}
    />
  );
}
