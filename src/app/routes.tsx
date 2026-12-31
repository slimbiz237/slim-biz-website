import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import ServicesPage from "./components/pages/ServicesPage";
import PortfolioPage from "./components/pages/PortfolioPage";
import PricingPage from "./components/pages/PricingPage";
import TestimonialsPage from "./components/pages/TestimonialsPage";
import BlogPage from "./components/pages/BlogPage";
import BlogPostPage from "./components/pages/BlogPostPage";
import ContactPage from "./components/pages/ContactPage";
import FAQPage from "./components/pages/FAQPage";
import CareersPage from "./components/pages/CareersPage";
import ConsultationPage from "./components/pages/ConsultationPage";
import TrainingPage from "./components/pages/TrainingPage";
import TrainingRegistrationPage from "./components/pages/TrainingRegistrationPage";
import CarDropshippingPage from "./components/pages/CarDropshippingPage";
import ImmigrationPage from "./components/pages/ImmigrationPage";
import ScholarshipPage from "./components/pages/ScholarshipPage";
import CybersecurityPage from "./components/pages/CybersecurityPage";
import PrivacyPolicyPage from "./components/pages/PrivacyPolicyPage";
import CookiePolicyPage from "./components/pages/CookiePolicyPage";
import TermsOfServicePage from "./components/pages/TermsOfServicePage";
import AdminPage from "./components/pages/AdminPage";

export const router = createBrowserRouter([
  {
    path: "/blog-admin",
    Component: AdminPage,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about",             Component: AboutPage },
      { path: "services",          Component: ServicesPage },
      { path: "portfolio",         Component: PortfolioPage },
      { path: "pricing",           Component: PricingPage },
      { path: "testimonials",      Component: TestimonialsPage },
      { path: "blog",              Component: BlogPage },
      { path: "blog/:slug",        Component: BlogPostPage },
      { path: "contact",           Component: ContactPage },
      { path: "faq",               Component: FAQPage },
      { path: "careers",           Component: CareersPage },
      { path: "consultation",      Component: ConsultationPage },
      { path: "training",          Component: TrainingPage },
      { path: "training/register", Component: TrainingRegistrationPage },
      { path: "car-dropshipping",  Component: CarDropshippingPage },
      { path: "immigration",       Component: ImmigrationPage },
      { path: "scholarship-2027",  Component: ScholarshipPage },
      { path: "cybersecurity",     Component: CybersecurityPage },
      { path: "privacy-policy",    Component: PrivacyPolicyPage },
      { path: "cookie-policy",     Component: CookiePolicyPage },
      { path: "terms-of-service",  Component: TermsOfServicePage },
    ],
  },
]);
