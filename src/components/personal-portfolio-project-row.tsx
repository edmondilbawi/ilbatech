import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  getPortfolioPath,
  type PortfolioProject,
} from "@/config/personal-portfolio";
import styles from "@/app/work/personal-portfolio/demo/portfolio.module.css";

export function PersonalPortfolioProjectRow({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
    <Link
      className={styles.projectRow}
      href={getPortfolioPath(`/projects/${project.slug}`)}
      aria-label={`Read the ${project.title} case study`}
    >
      <span className={styles.projectThumb}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 620px) 100vw, 135px"
        />
      </span>
      <span className={styles.projectRowCopy}>
        <span className={styles.projectMeta}>
          {project.category} · {project.year}
        </span>
        <strong>{project.title}</strong>
        <span>{project.shortDescription}</span>
      </span>
      <ArrowUpRight className={styles.projectArrow} aria-hidden="true" size={19} />
    </Link>
  );
}
