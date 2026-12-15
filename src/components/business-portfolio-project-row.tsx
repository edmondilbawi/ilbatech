import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type BusinessProject,
  getBusinessPortfolioPath,
} from "@/config/business-portfolio";
import styles from "@/app/work/business-portfolio/demo/business-portfolio.module.css";

export function BusinessPortfolioProjectRow({
  project,
}: {
  project: BusinessProject;
}) {
  return (
    <article className={styles.projectRow}>
      <Link href={getBusinessPortfolioPath(`/projects/${project.slug}`)}>
        <Image
          src={project.mainImage.src}
          alt={project.mainImage.alt}
          width={project.mainImage.width}
          height={project.mainImage.height}
          sizes="(max-width: 700px) 100vw, 145px"
          unoptimized
        />
        <div className={styles.projectRowContent}>
          <p className={styles.projectMeta}>
            {project.category} · {project.location}
          </p>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
        </div>
        <ArrowUpRight className={styles.rowArrow} aria-hidden="true" size={18} />
      </Link>
    </article>
  );
}
