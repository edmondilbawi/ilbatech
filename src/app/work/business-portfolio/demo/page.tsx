import type { Metadata } from "next";
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Hammer,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BusinessPortfolioProjectRow } from "@/components/business-portfolio-project-row";
import {
  BUSINESS_PROJECTS,
  BUSINESS_SERVICES,
  getBusinessPortfolioPath,
} from "@/config/business-portfolio";
import styles from "./business-portfolio.module.css";

export const metadata: Metadata = {
  title: { absolute: "Home — Dar & Form" },
};

const serviceIcons = [Building2, Armchair, Hammer] as const;

export default function BusinessPortfolioDemoPage() {
  const featuredProjects = [BUSINESS_PROJECTS[0], BUSINESS_PROJECTS[3]];

  return (
    <main id="business-main">
      <section className={styles.heroSection}>
        <div className={`${styles.shell} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Beirut, Lebanon · Est. 2018</p>
            <h1>Spaces designed around the way you live.</h1>
            <p className={styles.heroIntroduction}>
              An independent architecture and interior design studio working with
              people and businesses to create spaces that feel right for them.
            </p>
            <div className={styles.heroActions}>
              <Link
                className={styles.primaryButton}
                href={getBusinessPortfolioPath("/projects")}
              >
                Explore our projects <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
              <Link
                className={styles.textLink}
                href={getBusinessPortfolioPath("/studio")}
              >
                Get to know us
              </Link>
            </div>
          </div>
          <figure className={styles.heroFigure}>
            <Image
              src="/images/dar-form/hero-stone-house.jpg"
              alt="Mediterranean stone house surrounded by mature olive trees"
              width={1200}
              height={1600}
              sizes="(max-width: 700px) 74vw, 240px"
              preload
              unoptimized
            />
          </figure>
        </div>
      </section>

      <nav className={styles.expertiseStrip} aria-label="Dar & Form services">
        <div>
          <Link href={getBusinessPortfolioPath("/services#architecture")}>
            Architecture
          </Link>
          <i aria-hidden="true" />
          <Link href={getBusinessPortfolioPath("/services#interior-design")}>
            Interior Design
          </Link>
          <i aria-hidden="true" />
          <Link href={getBusinessPortfolioPath("/services#renovation")}>
            Renovation
          </Link>
        </div>
      </nav>

      <section className={`${styles.section} ${styles.beigeSection}`}>
        <div className={`${styles.shell} ${styles.approachBlock}`}>
          <p className={styles.eyebrow}>Our approach</p>
          <h2>Every project starts with a conversation.</h2>
          <p className={styles.leadText}>
            We take the time to understand your needs before making design decisions.
            From the first sketch to the final details, every choice has a purpose.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.shell}>
          <div className={styles.sectionHeadingRow}>
            <div>
              <p className={styles.eyebrow}>Our projects</p>
              <h2>Featured projects.</h2>
            </div>
            <Link
              className={styles.inlineLink}
              href={getBusinessPortfolioPath("/projects")}
            >
              View all <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>
          <div className={styles.projectRows}>
            {featuredProjects.map((project) => (
              <BusinessPortfolioProjectRow project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.beigeSection}`}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Our services</p>
            <h2>What we do.</h2>
          </div>
          <div className={styles.homeServices}>
            {BUSINESS_SERVICES.slice(0, 3).map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <Link
                  href={getBusinessPortfolioPath(`/services#${service.id}`)}
                  key={service.id}
                >
                  <Icon aria-hidden="true" size={21} strokeWidth={1.45} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              );
            })}
          </div>
          <Link
            className={styles.inlineLink}
            href={getBusinessPortfolioPath("/services")}
          >
            Explore all services <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
