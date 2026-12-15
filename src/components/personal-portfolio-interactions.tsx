"use client";

import { Check, Copy, Minus, Plus, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import {
  EXPERIENCES,
  FULL_CV_TEXT,
  PROJECTS,
  type ProjectCategory,
} from "@/config/personal-portfolio";
import { PersonalPortfolioProjectRow } from "@/components/personal-portfolio-project-row";
import styles from "@/app/work/personal-portfolio/demo/portfolio.module.css";

type ProjectFilter = "All" | ProjectCategory;

const filters: ProjectFilter[] = [
  "All",
  "Digital Strategy",
  "Business Analysis",
  "Research",
];

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) throw new Error("Copy command was not available.");
}

function useCopyConfirmation() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy(value: string) {
    try {
      await copyText(value);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
    }
  }

  return { copy, status };
}

export function ProjectFilterList() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <div className={styles.projectFilters} aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            className={
              filter === activeFilter ? styles.activeFilter : undefined
            }
            key={filter}
            type="button"
            aria-pressed={filter === activeFilter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className={styles.projectRows} aria-live="polite">
        {visibleProjects.map((project) => (
          <PersonalPortfolioProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}

export function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.experienceList}>
      {EXPERIENCES.map((experience, index) => {
        const isOpen = openIndex === index;
        const detailsId = `experience-details-${index}`;

        return (
          <article className={styles.experienceItem} key={experience.role}>
            <div className={styles.experienceDate}>
              <span>{experience.dates}</span>
              <i aria-hidden="true" />
            </div>
            <div className={styles.experienceContent}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>
                  <strong>{experience.role}</strong>
                  <span>
                    {experience.company} · {experience.location}
                  </span>
                </span>
                {isOpen ? (
                  <Minus aria-hidden="true" size={17} />
                ) : (
                  <Plus aria-hidden="true" size={17} />
                )}
              </button>
              {isOpen ? (
                <div id={detailsId} className={styles.experienceDetails}>
                  <p>{experience.description}</p>
                  <p className={styles.detailLabel}>Key responsibilities</p>
                  <ul>
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CopyCvButton() {
  const { copy, status } = useCopyConfirmation();

  return (
    <div className={styles.copyAction}>
      <button type="button" onClick={() => copy(FULL_CV_TEXT)}>
        {status === "copied" ? (
          <Check aria-hidden="true" size={15} />
        ) : (
          <Copy aria-hidden="true" size={15} />
        )}
        {status === "copied" ? "CV copied" : "Copy CV"}
      </button>
      <span role="status">
        {status === "error" ? "Copy failed. Please try again." : ""}
      </span>
    </div>
  );
}

export function CopyEmailButton() {
  const { copy, status } = useCopyConfirmation();

  return (
    <div className={styles.emailCopyAction}>
      <button
        type="button"
        aria-label="Copy karim@example.com"
        onClick={() => copy("karim@example.com")}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" size={16} />
        ) : (
          <Copy aria-hidden="true" size={16} />
        )}
      </button>
      <span role="status">
        {status === "copied"
          ? "Email copied"
          : status === "error"
            ? "Copy failed"
            : ""}
      </span>
    </div>
  );
}

type ContactFields = {
  name: string;
  email: string;
  message: string;
};

const initialFields: ContactFields = { name: "", email: "", message: "" };

export function PortfolioContactForm() {
  const [fields, setFields] = useState(initialFields);
  const [confirmation, setConfirmation] = useState("");
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  const formIsValid = Boolean(
    fields.name.trim() && fields.message.trim() && emailIsValid,
  );

  function updateField(field: keyof ContactFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setConfirmation("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formIsValid) return;

    setConfirmation(
      `Thank you, ${fields.name.trim()}. The demo form is complete. No message was sent.`,
    );
    setFields(initialFields);
  }

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit} noValidate>
      <h2>Send a message</h2>
      <label>
        Full name <span aria-hidden="true">*</span>
        <input
          name="name"
          type="text"
          value={fields.name}
          placeholder="Your name"
          autoComplete="name"
          required
          onChange={(event) => updateField("name", event.target.value)}
        />
      </label>
      <label>
        Email address <span aria-hidden="true">*</span>
        <input
          name="email"
          type="email"
          value={fields.email}
          placeholder="Your email"
          autoComplete="email"
          required
          aria-invalid={fields.email.length > 0 && !emailIsValid}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </label>
      <label>
        Message <span aria-hidden="true">*</span>
        <textarea
          name="message"
          value={fields.message}
          placeholder="How can I help?"
          required
          rows={5}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </label>
      <button className={styles.primaryButton} type="submit" disabled={!formIsValid}>
        Send message <Send aria-hidden="true" size={14} />
      </button>
      <p className={styles.formDisclosure}>Demo form only. No message will be sent.</p>
      <p className={styles.formConfirmation} role="status" aria-live="polite">
        {confirmation}
      </p>
    </form>
  );
}
