import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getBusinessPortfolioPath } from "@/config/business-portfolio";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main id="business-main">
      <section className={styles.privacyPage}>
        <div className={styles.narrowShell}>
          <h1>Privacy</h1>
          <p>
            This is a fictional business demonstration. The enquiry form does not send
            information to a real business or process payments.
          </p>
          <Link className={styles.returnLink} href={getBusinessPortfolioPath("/contact")}>
            <ArrowLeft aria-hidden="true" size={15} /> Back to contact
          </Link>
        </div>
      </section>
    </main>
  );
}
