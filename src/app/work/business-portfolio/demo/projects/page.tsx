import type { Metadata } from "next";
import { BusinessProjectFilterList } from "@/components/business-portfolio-interactions";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main id="business-main">
      <section className={styles.pageIntro}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Our projects</p>
          <h1>Explore our projects.</h1>
          <p className={styles.leadText}>
            A selection of residential, commercial and hospitality projects.
          </p>
        </div>
      </section>
      <section className={styles.projectsSection}>
        <div className={styles.shell}>
          <BusinessProjectFilterList />
        </div>
      </section>
    </main>
  );
}
