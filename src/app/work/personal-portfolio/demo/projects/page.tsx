import type { Metadata } from "next";
import { ProjectFilterList } from "@/components/personal-portfolio-interactions";
import styles from "../portfolio.module.css";

export const metadata: Metadata = {
  title: "Projects",
};

export default function PortfolioProjectsPage() {
  return (
    <main id="portfolio-main">
      <section className={styles.pageIntroSection}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Portfolio</p>
          <h1>My projects.</h1>
          <p className={styles.pageIntroduction}>
            A selection of projects exploring research, business analysis and digital
            strategy.
          </p>
          <ProjectFilterList />
        </div>
      </section>
    </main>
  );
}
