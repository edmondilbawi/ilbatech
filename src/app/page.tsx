import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HomepageEnquiry } from "@/components/homepage-enquiry";
import { HomepageServices } from "@/components/homepage-services";
import { HomepageWorkCarousel } from "@/components/homepage-work-carousel";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSitePath, SITE } from "@/config/site";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Digital Solutions That Start With an Idea",
  description: "ILBATECH helps people and businesses turn ideas and everyday challenges into practical digital solutions.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Solutions That Start With an Idea | ILBATECH",
    description: "Practical portfolios, websites, business systems, mobile apps and automation shaped around your goals.",
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ILBATECH — practical digital solutions" }],
  },
};

const siteUrl = `${SITE.productionUrl}/`;
const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}#website`, name: SITE.name, url: siteUrl },
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: SITE.name,
      url: siteUrl,
      logo: `${siteUrl}brand-mark.png`,
      email: SITE.email,
      telephone: SITE.phoneDisplay,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData).replace(/</g, "\\u003c") }} />
      <SiteHeader activePage="home" />
      <main id="top" className={styles.page}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span aria-hidden="true" />Welcome to ILBATECH</p>
              <h1 id="home-title"><span>It starts with&nbsp;</span><span>an idea.</span></h1>
              <span className={styles.headingRule} aria-hidden="true" />
              <p className={styles.heroText}>We help people and businesses turn their ideas and everyday challenges into practical digital solutions.</p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href={getSitePath("/work")}>Explore our work <ArrowUpRight aria-hidden="true" /></a>
                <a className={styles.outlineButton} href={getSitePath("/about")}>About us</a>
              </div>
            </div>
            <div className={styles.heroPlaceholder}>
              <Image
                src="/images/home/hero-development.webp"
                alt="Laptop and desktop monitor displaying programming code"
                fill
                preload
                unoptimized
                sizes="(max-width: 899px) calc(100vw - 32px), 400px"
                className={styles.heroImage}
              />
            </div>
          </div>
        </section>

        <HomepageServices />

        <section className={styles.about} aria-labelledby="home-about-title">
          <div className={`container ${styles.aboutGrid}`}>
            <div className={styles.aboutPlaceholder}>
              <Image
                src="/images/home/about-analysis.webp"
                alt="Designer sketching digital wireframes in a notebook beside a laptop"
                fill
                loading="lazy"
                unoptimized
                sizes="(max-width: 899px) calc(100vw - 32px), 43vw"
                className={styles.aboutImage}
              />
            </div>
            <div className={styles.aboutCopy}>
              <p className={styles.eyebrow}><span aria-hidden="true" />About Us</p>
              <h2 id="home-about-title">Every business works differently.</h2>
              <p>At ILBATECH, we take an analytical approach to understanding those differences and exploring how technology can help.</p>
              <a className={styles.aboutButton} href={getSitePath("/about")}>About us <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className={styles.work} aria-labelledby="home-work-title">
          <div className={`container ${styles.workGrid}`}>
            <div className={styles.workCopy}>
              <p className={styles.eyebrow}><span aria-hidden="true" />Our Work</p>
              <h2 id="home-work-title">See our work <span>in action.</span></h2>
              <p>Explore our interactive demos and experience different digital solutions for yourself.</p>
              <a className={styles.lightButton} href={getSitePath("/work")}>Explore demos <ArrowUpRight aria-hidden="true" /></a>
            </div>
            <HomepageWorkCarousel />
          </div>
        </section>

        <HomepageEnquiry />
      </main>
      <SiteFooter />
    </>
  );
}
