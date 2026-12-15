import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PersonalPortfolioFooter } from "@/components/personal-portfolio-footer";
import { PersonalPortfolioNavigation } from "@/components/personal-portfolio-navigation";
import { getSitePath } from "@/config/site";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: {
    default: "Karim Haddad — Personal Portfolio Demo",
    template: "%s — Karim Haddad",
  },
  description:
    "A fictional personal portfolio demonstration for business and digital strategy professional Karim Haddad.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function PersonalPortfolioDemoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={styles.portfolioRoot}>
      <a className={styles.skipLink} href="#portfolio-main">
        Skip to content
      </a>
      <div className={styles.demoToolbar}>
        <div className={styles.toolbarInner}>
          <Link className={styles.backToWork} href={getSitePath("/work")}>
            <ArrowLeft aria-hidden="true" size={14} />
            <span>Back to Work</span>
          </Link>
          <Link className={styles.toolbarWordmark} href={getSitePath("/")}>
            ILBA<span>TECH</span>
          </Link>
          <span className={styles.toolbarLabel}>Personal Portfolio Demo</span>
        </div>
      </div>
      <PersonalPortfolioNavigation />
      {children}
      <PersonalPortfolioFooter />
    </div>
  );
}
