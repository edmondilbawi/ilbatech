import type { Metadata } from "next";
import { Linkedin, Mail } from "lucide-react";
import {
  CopyEmailButton,
  PortfolioContactForm,
} from "@/components/personal-portfolio-interactions";
import styles from "../portfolio.module.css";

export const metadata: Metadata = {
  title: "Contact",
};

export default function PortfolioContactPage() {
  return (
    <main id="portfolio-main">
      <section className={styles.pageIntroSection}>
        <div className={`${styles.shell} ${styles.contactGrid}`}>
          <div>
            <p className={styles.eyebrow}>Get in touch</p>
            <h1>Let&apos;s connect.</h1>
            <p className={styles.pageIntroduction}>
              Open to professional opportunities, collaborations and project discussions.
            </p>

            <div className={styles.contactMethods}>
              <div>
                <Mail aria-hidden="true" size={18} />
                <div>
                  <span>Email</span>
                  <strong>karim@example.com</strong>
                </div>
                <CopyEmailButton />
              </div>
              <div>
                <Linkedin aria-hidden="true" size={18} />
                <div>
                  <span>LinkedIn</span>
                  <strong>Sample professional profile</strong>
                </div>
              </div>
            </div>
          </div>

          <PortfolioContactForm />
        </div>
      </section>
    </main>
  );
}
