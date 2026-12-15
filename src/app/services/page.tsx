import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ContactRound,
  Globe2,
  LayoutDashboard,
  Lightbulb,
  MessageCircleMore,
  Smartphone,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { ServiceRecommender } from "@/components/service-recommender";
import type {
  ServiceIconName,
  ServiceRecommendation,
} from "@/components/service-recommender";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSitePath } from "@/config/site";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Business Technology Services",
  description:
    "Portfolios, websites, custom business systems, mobile apps, AI and automation shaped around your needs.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Business Technology Services | ILBATECH",
    description: "Practical digital solutions guided by your needs and goals.",
    url: "/services/",
  },
};

const services: ServiceRecommendation[] = [
  {
    id: "portfolios",
    option: "Showcase my work or business",
    title: "Personal & Business Portfolios",
    description: "Present your identity, experience and work online.",
    examples: ["Personal portfolios", "Business portfolios"],
    icon: "portfolio",
    contactService: "Website Development",
  },
  {
    id: "websites",
    option: "Build an online presence or sell online",
    title: "Websites",
    description: "Create an online presence that reflects your business.",
    examples: ["Company websites", "Online stores", "Landing pages"],
    icon: "website",
    contactService: "Website Development",
  },
  {
    id: "business-systems",
    option: "Improve my business operations",
    title: "Custom Business Systems",
    description: "Simplify and organize your daily business operations.",
    examples: ["Business dashboards", "Booking platforms", "Ordering systems"],
    icon: "systems",
    contactService: "Not sure, I need advice",
  },
  {
    id: "mobile-apps",
    option: "Make my services accessible on mobile",
    title: "Mobile Apps",
    description: "Make your services accessible wherever your customers are.",
    examples: [
      "Customer applications",
      "Business management apps",
      "Service and booking apps",
    ],
    icon: "mobile",
    contactService: "Mobile Application",
  },
  {
    id: "ai-automation",
    option: "Save time and automate daily tasks",
    title: "AI & Automation",
    description: "Reduce repetitive tasks and make better use of your time.",
    examples: ["AI assistants", "Automated workflows", "Automated reporting"],
    icon: "automation",
    contactService: "AI & Task Automation",
  },
  {
    id: "general-consultation",
    option: "I'm still exploring my options",
    title: "Start with a conversation.",
    description:
      "Share your ideas or challenges with us. You don't need to have a specific solution in mind.",
    examples: [],
    icon: "general",
    contactService: "Not sure, I need advice",
  },
];

const serviceIcons = {
  portfolio: ContactRound,
  website: Globe2,
  systems: LayoutDashboard,
  mobile: Smartphone,
  automation: Workflow,
} satisfies Record<Exclude<ServiceIconName, "general">, typeof ContactRound>;

const approachSteps = [
  {
    number: "01",
    title: "Tell us about your needs",
    description: "Share your ideas, challenges and goals.",
    icon: MessageCircleMore,
  },
  {
    number: "02",
    title: "Explore the right solution",
    description: "We discuss your options and define what would work for you.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Bring your idea to life",
    description: "We develop the agreed solution around your requirements.",
    icon: Code2,
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <SiteHeader activePage="services" />
      <main id="top" className={styles.page}>
        <section className={styles.hero} aria-labelledby="services-title">
          <div className={`container ${styles.heroInner}`}>
            <p className={styles.heroLabel}>
              <span aria-hidden="true" />
              Our Services
              <span aria-hidden="true" />
            </p>
            <h1 id="services-title" className={styles.heroTitle}>
              <span>Your needs shape</span>
              <span>our solutions.</span>
            </h1>
            <p className={styles.heroCopy}>
              What we build is guided by your needs and the goals you want to achieve.
            </p>
            <a className={styles.scrollLink} href="#services-grid" aria-label="View our services">
              <ArrowDown aria-hidden="true" size={18} strokeWidth={1.7} />
            </a>
          </div>
        </section>

        <section className={styles.servicesSection} aria-label="Services">
          <div className="container">
            <div id="services-grid" className={styles.serviceGrid}>
              {services.slice(0, 5).map((service) => {
                const Icon = serviceIcons[service.icon as Exclude<ServiceIconName, "general">];

                return (
                  <article
                    className={`${styles.serviceCard} ${
                      service.id === "websites" ||
                      service.id === "mobile-apps" ||
                      service.id === "ai-automation"
                        ? styles.serviceCardSage
                        : ""
                    }`}
                    key={service.id}
                  >
                    <div className={styles.cardTop}>
                      <span className={styles.serviceIcon}>
                        <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
                      </span>
                      <span className={styles.cardAccent} aria-hidden="true" />
                    </div>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <div className={styles.cardDivider} aria-hidden="true" />
                    <ul>
                      {service.examples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <ServiceRecommender services={services} />
          </div>
        </section>

        <section className={styles.approach} aria-labelledby="approach-title">
          <div className="container">
            <p className={styles.sectionLabel}>Our Approach</p>
            <h2 id="approach-title" className={styles.sectionTitle}>
              How we work with you.
            </h2>
            <div className={styles.approachGrid}>
              {approachSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <article className={styles.approachStep} key={step.number}>
                    <div className={styles.approachTop}>
                      <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
                      <span>{step.number}</span>
                    </div>
                    <div className={styles.approachDivider} aria-hidden="true" />
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className={styles.contactCta} aria-labelledby="services-contact-title">
          <div className={`container ${styles.contactCtaInner}`}>
            <h2 id="services-contact-title">Have something in mind?</h2>
            <p>Even if you&apos;re not sure where to start, we can explore your idea together.</p>
            <Link className={styles.contactButton} href={getSitePath("/contact#contact-form")}>
              Let&apos;s Talk
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter page="services" />
    </>
  );
}
