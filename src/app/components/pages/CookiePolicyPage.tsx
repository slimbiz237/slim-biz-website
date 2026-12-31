import { useEffect } from "react";
import LegalPage from "./LegalPage";

export default function CookiePolicyPage() {
  useEffect(() => {
    document.title = "Cookie Policy | SLIM BIZ Marketing Agency";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "How SLIM BIZ Marketing Agency uses cookies on slimbizmarketingagency.com, including the cookie used to remember your language preference.";
  }, []);

  return (
    <LegalPage
      tag="Legal"
      title="Cookie Policy"
      subtitle="What cookies this site uses, and why."
      lastUpdated="December 31, 2026"
      sections={[
        {
          heading: "What are cookies?",
          body: [
            "Cookies are small text files placed on your device when you visit a website. They let a site remember information about your visit, such as a preference you've chosen, so it doesn't have to ask you again the next time you load a page.",
          ],
        },
        {
          heading: "Cookies we currently use",
          body: [
            "slimbizmarketingagency.com currently uses one cookie that is strictly necessary for a feature you choose to use: when you switch the site's language using the FR/EN toggle in the navigation menu, a cookie (set via Google's Website Translator service) remembers your choice so the site stays in your selected language as you browse. This cookie is only set when you actively use the language toggle.",
            "We do not currently use cookies for advertising, and we do not currently run analytics or tracking cookies on this site. If that changes in the future, we will update this policy and ask for your consent where required before any such cookie is set.",
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "The language toggle relies on Google's Website Translator service, which may set its own cookies as part of providing that translation. This is governed by Google's own privacy practices, which are outside our control.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can control or delete cookies at any time through your browser settings. Most browsers let you block cookies entirely or clear existing ones; be aware that blocking the translation cookie will simply mean the language toggle no longer remembers your choice between visits — it will not affect the rest of the site's functionality.",
          ],
        },
        {
          heading: "Questions",
          body: [
            "If you have questions about this Cookie Policy, contact us at info@slimbizmarketingagency.com or +237 657 202 002.",
          ],
        },
      ]}
    />
  );
}
