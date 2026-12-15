import type { Metadata } from "next";
import { ArrowUpRight, BarChart3, Lightbulb, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PortfolioContactInvitation } from "@/components/personal-portfolio-footer";
import { PersonalPortfolioProjectRow } from "@/components/personal-portfolio-project-row";
import {
  getPortfolioPath,
  PORTRAIT,
  PROJECTS,
} from "@/config/personal-portfolio";
import styles from "./portfolio.module.css";

export const metadata: Metadata = {
  title: "Home",
};

const approachSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Ask the right questions.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Analyze",
    description: "Identify what matters.",
    Icon: BarChart3,
  },
  {
    number: "03",
    title: "Solve",
    description: "Develop practical solutions.",
    Icon: Lightbulb,
  },
];

export default function PersonalPortfolioDemoPage() {
  return (
    <>
      <main id="portfolio-main">
        <section className={styles.heroSection}>
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <span className={styles.sandLine} aria-hidden="true" />
              <h1>
                Karim Haddad<span>.</span>
              </h1>
              <p className={styles.professionalTitle}>
                Business &amp; Digital Strategy Professional
              </p>
              <p className={styles.heroIntroduction}>
                I connect business needs with digital solutions through research,
                analysis and thoughtful design.
              </p>
              <div className={styles.heroActions}>
                <Link
                  className={styles.primaryButton}
                  href={getPortfolioPath("/projects")}
                >
                  Explore my work <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <Link
                  className={styles.textButton}
                  href={getPortfolioPath("/about")}
                >
                  About me
                </Link>
              </div>
              <p className={styles.locationLine}>
                <MapPin aria-hidden="true" size={14} /> Based in Lebanon
              </p>
            </div>
            <figure className={styles.portraitFigure}>
              <Image
                className={styles.portraitImage}
                src={PORTRAIT.src}
                alt={PORTRAIT.alt}
                width={660}
                height={880}
                unoptimized
                priority
                sizes="(max-width: 700px) 180px, 220px"
              />
              <figcaption>
                Fictional identity; portrait photograph is illustrative.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.expertiseStrip} aria-label="Areas of expertise">
          <div className={styles.expertiseInner}>
            <span>Business Analysis</span>
            <i aria-hidden="true" />
            <span>Digital Strategy</span>
            <i aria-hidden="true" />
            <span>User Experience</span>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={`${styles.shell} ${styles.approachSection}`}>
            <div className={styles.approachIntroduction}>
              <div className={styles.approachLabel}>
                <span aria-hidden="true" />
                <p className={styles.eyebrow}>My approach</p>
              </div>
              <h2>Understanding before solving.</h2>
              <p className={styles.leadText}>
                I believe the right solutions begin with the right questions. My
                approach combines analytical thinking and creativity to make complex
                challenges simpler.
              </p>
            </div>
            <div className={styles.approachSteps}>
              {approachSteps.map(({ number, title, description, Icon }) => (
                <article key={number}>
                  <span className={styles.approachIcon}>
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <span className={styles.approachNumber}>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.contentSection} ${styles.beigeSection}`}>
          <div className={styles.shell}>
            <div className={styles.sectionHeadingRow}>
              <div>
                <p className={styles.eyebrow}>Portfolio</p>
                <h2>Selected projects.</h2>
              </div>
              <Link className={styles.inlineLink} href={getPortfolioPath("/projects")}>
                View all <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </div>
            <div className={styles.projectRows}>
              {PROJECTS.map((project) => (
                <PersonalPortfolioProjectRow key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <PortfolioContactInvitation />
    </>
  );
}
