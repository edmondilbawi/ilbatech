import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { BusinessPortfolioFooter } from "@/components/business-portfolio-footer";
import { BusinessPortfolioNavigation } from "@/components/business-portfolio-navigation";
import { getSitePath } from "@/config/site";
import styles from "./business-portfolio.module.css";

export const metadata: Metadata = {
  title: {
    default: "Dar & Form — Business Portfolio Demo",
    template: "%s — Dar & Form",
  },
  description:
    "A fictional architecture and interior design business portfolio demonstration by ILBATECH.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function BusinessPortfolioDemoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={styles.businessRoot}>
      <a className={styles.skipLink} href="#business-main">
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
          <span className={styles.toolbarLabel}>Business Portfolio Demo</span>
        </div>
      </div>
      <BusinessPortfolioNavigation />
      {children}
      <BusinessPortfolioFooter />
    </div>
  );
}
