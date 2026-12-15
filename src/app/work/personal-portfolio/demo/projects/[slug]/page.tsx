import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  PenTool,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioPath, PROJECTS } from "@/config/personal-portfolio";
import styles from "../../portfolio.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  return { title: project?.title ?? "Project" };
}

const processSteps = [
  { label: "Discover", Icon: Search },
  { label: "Analyze", Icon: BarChart3 },
  { label: "Develop", Icon: PenTool },
  { label: "Review", Icon: CheckCircle2 },
];

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const previousProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main id="portfolio-main">
      <article className={styles.caseStudy}>
        <div className={styles.shell}>
          <Link className={styles.returnLink} href={getPortfolioPath("/projects")}>
            <ArrowLeft aria-hidden="true" size={14} /> All projects
          </Link>
          <p className={styles.projectMeta}>
            {project.category} · {project.year}
          </p>
          <h1>{project.title}</h1>
          <p className={styles.caseLead}>{project.shortDescription}</p>

          <div className={styles.caseMediaRow}>
            <div className={styles.caseImage}>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1400}
                height={900}
                unoptimized
                priority
                sizes="(max-width: 700px) 100vw, 280px"
              />
            </div>
            <div className={styles.caseTools}>
              <p className={styles.eyebrow}>Tools &amp; methods</p>
              <strong>{project.tools}</strong>
            </div>
          </div>

          <div className={styles.caseNarrativeGrid}>
            <section>
              <p className={styles.eyebrow}>The challenge</p>
              <h2>The challenge.</h2>
              <p>{project.challenge}</p>
            </section>
            <section>
              <p className={styles.eyebrow}>My contribution</p>
              <h2>My contribution.</h2>
              <p>{project.contribution}</p>
            </section>
          </div>

          <section className={styles.processSection} aria-labelledby="process-title">
            <p className={styles.eyebrow}>Project process</p>
            <h2 id="process-title">From discovery to review.</h2>
            <div className={styles.processStrip}>
              {processSteps.map(({ label, Icon }, index) => (
                <div key={label}>
                  <span>
                    <Icon aria-hidden="true" size={17} />
                    {label}
                  </span>
                  {index < processSteps.length - 1 ? (
                    <ArrowRight aria-hidden="true" size={14} />
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <div className={styles.caseOutcomeGrid}>
            <section>
              <p className={styles.eyebrow}>Key takeaways</p>
              <h2>What the work clarified.</h2>
              <ul>
                {project.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>
            <section>
              <p className={styles.eyebrow}>Deliverables</p>
              <h2>Project output.</h2>
              <p>{project.deliverables}</p>
            </section>
          </div>

          <p className={styles.caseDisclosure}>
            This is an illustrative portfolio project created for a fictional
            demonstration. It does not represent a real client engagement or commercial
            outcome.
          </p>

          <nav className={styles.projectPagination} aria-label="Project navigation">
            <Link href={getPortfolioPath(`/projects/${previousProject.slug}`)}>
              <ArrowLeft aria-hidden="true" size={15} />
              <span>
                <small>Previous project</small>
                {previousProject.title}
              </span>
            </Link>
            <Link href={getPortfolioPath(`/projects/${nextProject.slug}`)}>
              <span>
                <small>Next project</small>
                {nextProject.title}
              </span>
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
