import type { Metadata } from "next";
import { BusinessServicesAccordion } from "@/components/business-portfolio-interactions";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "Services" };

const process = [
  "Initial consultation",
  "Concept development",
  "Design development",
  "Technical documentation",
  "Project coordination",
] as const;

export default function ServicesPage() {
  return (
    <main id="business-main">
      <section className={styles.pageIntro}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Our services</p>
          <h1>What we do.</h1>
        </div>
      </section>
      <section className={styles.servicesSection}>
        <div className={styles.shell}>
          <BusinessServicesAccordion />
          <div className={styles.designProcess}>
            <h2>Our design process</h2>
            <ol>
              {process.map((stage, index) => (
                <li key={stage}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i aria-hidden="true" />
                  <strong>{stage}</strong>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
