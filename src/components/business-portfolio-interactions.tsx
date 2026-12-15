"use client";

import {
  Armchair,
  Building2,
  Check,
  ClipboardList,
  Copy,
  Hammer,
  Minus,
  Plus,
  Send,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { BusinessPortfolioProjectRow } from "@/components/business-portfolio-project-row";
import {
  BUSINESS_FAQS,
  BUSINESS_PROJECTS,
  BUSINESS_SERVICES,
  type BusinessProjectCategory,
} from "@/config/business-portfolio";
import styles from "@/app/work/business-portfolio/demo/business-portfolio.module.css";

const serviceIcons = [Building2, Armchair, Hammer, ClipboardList] as const;

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Some browsers expose the Clipboard API while blocking it by policy.
      // Fall through to the selection-based copy method in that case.
    }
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

  if (!copied) throw new Error("Copy command was unavailable.");
}

export function CopyBusinessEmailButton({ label = false }: { label?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function handleCopy() {
    try {
      await copyText("studio@example.com");
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
    }
  }

  return (
    <span className={styles.copyEmailAction}>
      <button
        type="button"
        aria-label="Copy studio@example.com"
        onClick={handleCopy}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" size={15} />
        ) : (
          <Copy aria-hidden="true" size={15} />
        )}
        {label ? (status === "copied" ? "Email copied" : "Copy email") : null}
      </button>
      <span role="status" aria-live="polite">
        {!label && status === "copied"
          ? "Email copied"
          : status === "error"
            ? "Copy failed"
            : ""}
      </span>
    </span>
  );
}

type ProjectFilter = "All" | BusinessProjectCategory;
const projectFilters: ProjectFilter[] = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
];

export function BusinessProjectFilterList() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const projects = useMemo(
    () =>
      activeFilter === "All"
        ? BUSINESS_PROJECTS
        : BUSINESS_PROJECTS.filter(
            (project) => project.category === activeFilter,
          ),
    [activeFilter],
  );

  return (
    <>
      <div className={styles.filterList} aria-label="Filter projects">
        {projectFilters.map((filter) => (
          <button
            className={filter === activeFilter ? styles.activeFilter : undefined}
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
        {projects.map((project) => (
          <BusinessPortfolioProjectRow project={project} key={project.slug} />
        ))}
      </div>
    </>
  );
}

export function BusinessServicesAccordion() {
  const [openService, setOpenService] = useState<string>(BUSINESS_SERVICES[0].id);

  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.slice(1);
      if (BUSINESS_SERVICES.some((service) => service.id === id)) {
        setOpenService(id);
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ block: "center" });
        });
      }
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <div className={styles.accordionList}>
      {BUSINESS_SERVICES.map((service, index) => {
        const Icon = serviceIcons[index];
        const isOpen = openService === service.id;
        const panelId = `${service.id}-details`;

        return (
          <article className={styles.serviceAccordionItem} id={service.id} key={service.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenService(isOpen ? "" : service.id)}
            >
              <span className={styles.serviceAccordionIcon}>
                <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
              </span>
              <span className={styles.serviceAccordionCopy}>
                <strong>{service.title}</strong>
                <span>{service.description}</span>
              </span>
              {isOpen ? (
                <Minus aria-hidden="true" size={18} />
              ) : (
                <Plus aria-hidden="true" size={18} />
              )}
            </button>
            {isOpen ? (
              <div className={styles.accordionPanel} id={panelId}>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={14} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

export function BusinessFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.faqList}>
      {BUSINESS_FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-answer-${index}`;

        return (
          <article className={styles.faqItem} key={faq.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span>{faq.question}</span>
              {isOpen ? (
                <Minus aria-hidden="true" size={18} />
              ) : (
                <Plus aria-hidden="true" size={18} />
              )}
            </button>
            {isOpen ? (
              <p id={panelId} className={styles.faqAnswer}>
                {faq.answer}
              </p>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

type EnquiryFields = {
  name: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  budget: string;
  message: string;
};

const initialFields: EnquiryFields = {
  name: "",
  email: "",
  phone: "",
  location: "",
  projectType: "Not decided yet",
  budget: "Not decided yet",
  message: "",
};

export function BusinessEnquiryForm() {
  const [fields, setFields] = useState(initialFields);
  const [confirmation, setConfirmation] = useState("");
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  const formIsValid = Boolean(
    fields.name.trim() && fields.message.trim() && emailIsValid,
  );

  function updateField(field: keyof EnquiryFields, value: string) {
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
    <form className={styles.enquiryForm} onSubmit={handleSubmit} noValidate>
      <h2>Project enquiry</h2>
      <div className={styles.formGrid}>
        <label>
          Full name <span aria-hidden="true">*</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            required
            onChange={(event) => updateField("name", event.target.value)}
          />
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email"
            value={fields.email}
            required
            aria-invalid={fields.email.length > 0 && !emailIsValid}
            onChange={(event) => updateField("email", event.target.value)}
          />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Optional"
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
        </label>
        <label>
          Project location
          <input
            name="location"
            type="text"
            autoComplete="address-level2"
            placeholder="City or area"
            value={fields.location}
            onChange={(event) => updateField("location", event.target.value)}
          />
        </label>
        <label>
          Project type
          <select
            name="projectType"
            value={fields.projectType}
            onChange={(event) => updateField("projectType", event.target.value)}
          >
            {[
              "Not decided yet",
              "Residential",
              "Commercial",
              "Hospitality",
              "Renovation",
              "Other",
            ].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Estimated budget (USD)
          <select
            name="budget"
            value={fields.budget}
            onChange={(event) => updateField("budget", event.target.value)}
          >
            {[
              "Not decided yet",
              "Under $25,000",
              "$25,000–$75,000",
              "$75,000–$150,000",
              "Above $150,000",
            ].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className={styles.fullWidthField}>
          Message <span aria-hidden="true">*</span>
          <textarea
            name="message"
            placeholder="Tell us about your project."
            rows={5}
            value={fields.message}
            required
            onChange={(event) => updateField("message", event.target.value)}
          />
        </label>
      </div>
      <button className={styles.primaryButton} type="submit" disabled={!formIsValid}>
        Submit enquiry <Send aria-hidden="true" size={14} />
      </button>
      <p className={styles.formDisclosure}>Demo form only. No message will be sent.</p>
      <p className={styles.formConfirmation} role="status" aria-live="polite">
        {confirmation}
      </p>
    </form>
  );
}
