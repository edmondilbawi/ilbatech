import type { Metadata } from "next";
import Image from "next/image";
import { CopyCvButton } from "@/components/personal-portfolio-interactions";
import { EXPERIENCES, PORTRAIT } from "@/config/personal-portfolio";
import styles from "../portfolio.module.css";

export const metadata: Metadata = {
  title: "CV",
};

export default function PortfolioCvPage() {
  return (
    <main id="portfolio-main">
      <section className={styles.cvSection}>
        <div className={styles.shell}>
          <div className={styles.cvToolbar}>
            <p className={styles.eyebrow}>Curriculum vitae</p>
            <CopyCvButton />
          </div>

          <header className={styles.cvHeader}>
            <div>
              <h1>Karim Haddad.</h1>
              <p className={styles.professionalTitle}>
                Business &amp; Digital Strategy Professional
              </p>
              <p>Lebanon · karim@example.com</p>
            </div>
            <figure>
              <Image
                src={PORTRAIT.src}
                alt={PORTRAIT.alt}
                width={80}
                height={80}
                unoptimized
                sizes="80px"
              />
              <figcaption>Illustrative portrait</figcaption>
            </figure>
          </header>

          <div className={styles.cvContent}>
            <section>
              <h2>Professional profile</h2>
              <p>
                Focused on business analysis, digital strategy, research and practical
                problem solving.
              </p>
            </section>

            <section>
              <h2>Experience</h2>
              <div className={styles.cvExperienceList}>
                {EXPERIENCES.map((experience) => (
                  <article key={experience.role}>
                    <span>{experience.dates}</span>
                    <div>
                      <h3>{experience.role}</h3>
                      <strong>
                        {experience.company} · {experience.location}
                      </strong>
                      <p>{experience.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className={styles.cvColumns}>
              <section>
                <h2>Education</h2>
                <p>Bachelor&apos;s in Business &amp; Technology · 2018–2022</p>
                <p>User Experience Design · 2023</p>
              </section>
              <section>
                <h2>Skills</h2>
                <p>
                  Business analysis, digital strategy, process mapping, research and
                  interface planning.
                </p>
              </section>
              <section>
                <h2>Languages</h2>
                <p>Arabic — Native. English — Fluent. French — Intermediate.</p>
              </section>
            </div>
          </div>

          <p className={styles.cvDisclosure}>
            Karim Haddad is a fictional demonstration identity. The portrait is
            illustrative and does not represent the photographed person&apos;s biography or
            qualifications.
          </p>
        </div>
      </section>
    </main>
  );
}
