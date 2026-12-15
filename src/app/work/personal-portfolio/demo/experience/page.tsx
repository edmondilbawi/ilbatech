import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ExperienceAccordion } from "@/components/personal-portfolio-interactions";
import { getPortfolioPath } from "@/config/personal-portfolio";
import styles from "../portfolio.module.css";

export const metadata: Metadata = {
  title: "Experience",
};

export default function PortfolioExperiencePage() {
  return (
    <main id="portfolio-main">
      <section className={styles.pageIntroSection}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Professional journey</p>
          <h1>Experience.</h1>
          <p className={styles.pageIntroduction}>
            The roles and responsibilities that have shaped my professional development.
          </p>
          <ExperienceAccordion />
          <Link className={styles.primaryButton} href={getPortfolioPath("/cv")}>
            View full CV <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
