import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BusinessFaqAccordion } from "@/components/business-portfolio-interactions";
import { getBusinessPortfolioPath } from "@/config/business-portfolio";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "FAQs" };

export default function FaqsPage() {
  return (
    <main id="business-main">
      <section className={styles.pageIntro}>
        <div className={styles.narrowShell}>
          <p className={styles.eyebrow}>FAQs</p>
          <h1>Frequently asked questions.</h1>
        </div>
      </section>
      <section className={styles.faqSection}>
        <div className={styles.narrowShell}>
          <BusinessFaqAccordion />
          <Link className={styles.inlineLink} href={getBusinessPortfolioPath("/contact")}>
            Get in touch <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
