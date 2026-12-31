import { useEffect } from "react";
import LegalPage from "./LegalPage";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = "Privacy Policy | SLIM BIZ Marketing Agency";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "SLIM BIZ Marketing Agency's privacy policy: what information we collect through our website, how we use it, and how to contact us about it.";
  }, []);

  return (
    <LegalPage
      tag="Legal"
      title="Privacy Policy"
      subtitle="How SLIM BIZ collects, uses, and protects the information you share with us."
      lastUpdated="December 31, 2026"
      sections={[
        {
          heading: "Who we are",
          body: [
            "SLIM BIZ Marketing Agency (SLIM BIZ SARL) is a marketing and advertising agency based at Rond Point Express, Yaoundé, Cameroon. This policy explains how we handle personal information submitted through slimbizmarketingagency.com.",
          ],
        },
        {
          heading: "Information we collect",
          body: [
            "We collect information you choose to give us directly, such as through our contact form, training registration form, job application pages, or by messaging us on WhatsApp or by phone. Depending on the form, this may include your name, email address, phone number, the service or training programme you're interested in, a scholarship code, and any message or details you provide.",
            "We do not collect payment card information through this website — training and scholarship fees are arranged and confirmed directly with our team.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use the information you submit to respond to your enquiry, process a training or scholarship registration, follow up on a job application, or otherwise provide the service you've requested. We do not sell your personal information to third parties.",
          ],
        },
        {
          heading: "How we store and protect it",
          body: [
            "Form submissions are sent to our team's email and handled by the people responsible for the relevant service (training, careers, client enquiries). We take reasonable steps to keep this information secure, but no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "This site uses a cookie related to the FR/EN language toggle. See our Cookie Policy for details.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can ask us at any time what information we hold about you, ask us to correct it, or ask us to delete it, by contacting us using the details below. We will respond to reasonable requests within a reasonable timeframe.",
          ],
        },
        {
          heading: "Contact us",
          body: [
            "If you have questions about this Privacy Policy or how your information is handled, contact us at info@slimbizmarketingagency.com or +237 657 202 002.",
          ],
        },
      ]}
    />
  );
}
