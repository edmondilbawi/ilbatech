import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  MapPin,
  Ruler,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BUSINESS_PROJECTS,
  getBusinessPortfolioPath,
} from "@/config/business-portfolio";
import styles from "../../business-portfolio.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return BUSINESS_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = BUSINESS_PROJECTS.find((item) => item.slug === slug);
  return { title: project?.title ?? "Project" };
}

export default async function BusinessProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = BUSINESS_PROJECTS.findIndex((item) => item.slug === slug);
  if (projectIndex < 0) notFound();

  const project = BUSINESS_PROJECTS[projectIndex];
  const previous =
    BUSINESS_PROJECTS[
      (projectIndex - 1 + BUSINESS_PROJECTS.length) % BUSINESS_PROJECTS.length
    ];
  const next = BUSINESS_PROJECTS[(projectIndex + 1) % BUSINESS_PROJECTS.length];

  const projectDetails = [
    { label: "Location", value: project.location, Icon: MapPin },
    { label: "Area", value: project.area, Icon: Ruler },
    { label: "Year", value: project.year, Icon: CalendarDays },
    { label: "Type", value: project.category, Icon: Building2 },
  ] as const;

  return (
    <main id="business-main">
      <article className={styles.caseStudy}>
        <header className={`${styles.shell} ${styles.caseHeader}`}>
          <Link
            className={styles.returnLink}
            href={getBusinessPortfolioPath("/projects")}
          >
            <ArrowLeft aria-hidden="true" size={15} /> All projects
          </Link>
          <p className={styles.eyebrow}>
            {project.category} · {project.year}
          </p>
          <h1>{project.title}</h1>
          <p className={styles.leadText}>{project.shortDescription}</p>
        </header>

        <section className={`${styles.shell} ${styles.projectDetailsGrid}`}>
          <Image
            src={project.mainImage.src}
            alt={project.mainImage.alt}
            width={project.mainImage.width}
            height={project.mainImage.height}
            sizes="(max-width: 700px) 100vw, 300px"
            loading="eager"
            unoptimized
          />
          <div>
            <p className={styles.eyebrow}>Project details</p>
            <dl>
              {projectDetails.map(({ label, value, Icon }) => (
                <div key={label}>
                  <Icon aria-hidden="true" size={18} strokeWidth={1.5} />
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${styles.compactSection} ${styles.beigeSection}`}>
          <div className={`${styles.narrowShell} ${styles.caseNarrative}`}>
            <div>
              <h2>The brief</h2>
              <p>{project.brief}</p>
            </div>
            <div>
              <h2>Design approach</h2>
              <p>{project.designApproach}</p>
            </div>
            <div>
              <h2>Scope of work</h2>
              <p>{project.scope}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.shell}>
            <h2>Design details</h2>
            <div className={styles.designDetailsGrid}>
              {project.detailImages.map((image) => (
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  unoptimized
                  key={image.src}
                />
              ))}
            </div>
            <p className={styles.projectDisclosure}>
              Fictional portfolio project with illustrative architectural photography.
            </p>
          </div>
        </section>

        <nav className={`${styles.shell} ${styles.projectNavigation}`} aria-label="Project navigation">
          <Link href={getBusinessPortfolioPath(`/projects/${previous.slug}`)}>
            <ArrowLeft aria-hidden="true" size={15} />
            <span>
              <small>Previous project</small>
              {previous.title}
            </span>
          </Link>
          <Link href={getBusinessPortfolioPath(`/projects/${next.slug}`)}>
            <span>
              <small>Next project</small>
              {next.title}
            </span>
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </article>
    </main>
  );
}
