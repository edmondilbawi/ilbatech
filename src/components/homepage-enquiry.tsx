"use client";

import { FormEvent, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Globe2,
  HelpCircle,
  LayoutDashboard,
  PanelsTopLeft,
  Smartphone,
  Workflow,
  X,
} from "lucide-react";
import { GOOGLE_FORM } from "@/config/google-form";
import { getSitePath, SITE } from "@/config/site";
import {
  GOOGLE_FORM_TRANSPORT,
  useGoogleFormSubmission,
} from "@/components/google-form-submission";
import styles from "@/app/home.module.css";

type EnquiryAnswers = {
  solution: string;
  process: string;
  details: string;
  name: string;
  email: string;
};

const INITIAL_ANSWERS: EnquiryAnswers = { solution: "", process: "", details: "", name: "", email: "" };
const SOLUTIONS = [
  { label: "A personal or business portfolio.", service: "Website Development", icon: PanelsTopLeft },
  { label: "A website.", service: "Website Development", icon: Globe2 },
  { label: "A custom business system.", service: "Not sure, I need advice", icon: LayoutDashboard },
  { label: "A mobile app.", service: "Mobile Application", icon: Smartphone },
  { label: "AI & Automation.", service: "AI & Task Automation", icon: Workflow },
  { label: "I'm not sure yet.", service: "Not sure, I need advice", icon: Compass },
] as const;

const PROCESS_OPTIONS = [
  "I'm exploring my options.",
  "I have a general direction.",
  "I know what I need.",
  "I'm ready to get started.",
] as const;

const QUESTIONS = [
  { title: "What kind of solution are you looking for?", text: "Choose the option closest to what you have in mind." },
  { title: "Where are you in the process?", text: "You don't need to have everything figured out." },
  { title: "Tell us a little more.", text: "Share your idea or the challenge you'd like to address." },
  { title: "What should we call you?", text: "Let's put a name to the conversation." },
  { title: "How can we reach you?", text: "Leave your email so we can get in touch." },
] as const;

const FAQS = [
  {
    question: "Do I need a clear idea before contacting you?",
    answer: "No. You can share a general idea or a challenge you're facing. We can explore the possibilities together.",
  },
  {
    question: "Can you develop a solution specifically for my business?",
    answer: "Yes. Our approach begins with understanding your requirements, operations and goals before defining a suitable solution.",
  },
  {
    question: "How much does a digital solution cost?",
    answer: "The cost depends on the scope, features and complexity of the project. We can discuss your requirements before determining a price.",
  },
  {
    question: "How long does a project take?",
    answer: "The timeline depends on the size and requirements of the project. An estimated schedule can be discussed once the scope is clear.",
  },
  {
    question: "Can I explore examples before getting started?",
    answer: "Yes. Our Work page includes interactive demonstrations that allow you to experience different types of digital solutions.",
  },
] as const;

const emailIsValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export function HomepageEnquiry() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<EnquiryAnswers>(INITIAL_ANSWERS);
  const [faqOpen, setFaqOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const {
    status,
    startSubmission,
    finishSubmission,
    failSubmission,
    handleIframeLoad,
    clearSubmissionError,
  } = useGoogleFormSubmission();

  const updateAnswer = (field: keyof EnquiryAnswers, value: string) => {
    setAnswers((current) => ({ ...current, [field]: value }));
    clearSubmissionError();
  };

  const stepIsValid = [
    Boolean(answers.solution),
    Boolean(answers.process),
    Boolean(answers.details.trim()),
    Boolean(answers.name.trim()),
    emailIsValid(answers.email),
  ][step];

  const selectedService = SOLUTIONS.find((option) => option.label === answers.solution)?.service ?? "Not sure, I need advice";
  const projectSummary = `Process stage: ${answers.process}\n\nProject idea or challenge: ${answers.details.trim()}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!emailIsValid(answers.email)) {
      event.preventDefault();
      return;
    }

    if (honeypotRef.current?.value.trim()) {
      event.preventDefault();
      finishSubmission();
      return;
    }

    if (!startSubmission()) event.preventDefault();
  };

  const firstName = answers.name.trim().split(/\s+/)[0] || "there";

  return (
    <section className={styles.enquiry} aria-labelledby="enquiry-title">
      <div className={`container ${styles.enquiryInner}`}>
        <div className={styles.enquiryHeading}>
          <p className={styles.centeredEyebrow}>Let&apos;s Talk</p>
          <h2 id="enquiry-title">What do you have in mind?</h2>
          <p>Let&apos;s start with a conversation.</p>
        </div>

        <ol className={styles.enquiryProgress} aria-label="Enquiry progress">
          {QUESTIONS.map((question, index) => {
            const completed = status === "success" || index < step;
            const current = status !== "success" && index === step;
            return (
              <li key={question.title} className={completed ? styles.completedStep : current ? styles.currentStep : undefined}>
                <button
                  type="button"
                  aria-label={completed ? `Return to step ${index + 1}: ${question.title}` : `Step ${index + 1}: ${question.title}`}
                  aria-current={current ? "step" : undefined}
                  disabled={!completed || status === "success"}
                  onClick={() => setStep(index)}
                >
                  {completed ? <Check aria-hidden="true" /> : index + 1}
                </button>
              </li>
            );
          })}
        </ol>

        <form
          className={styles.enquiryCard}
          {...GOOGLE_FORM_TRANSPORT}
          onSubmit={handleSubmit}
        >
          {status === "success" ? (
            <div className={styles.enquirySuccess} role="status">
              <span><Check aria-hidden="true" /></span>
              <h3>Thank you, {firstName}.</h3>
              <p>ILBATECH will get in touch with you as soon as possible.</p>
            </div>
          ) : (
            <div className={styles.question} key={step}>
              <span className={styles.questionNumber}>0{step + 1}</span>
              <h3>{QUESTIONS[step].title}</h3>
              <p>{QUESTIONS[step].text}</p>

              {step === 0 ? (
                <div className={styles.solutionGrid} role="group" aria-label={QUESTIONS[0].title}>
                  {SOLUTIONS.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        type="button"
                        key={option.label}
                        className={answers.solution === option.label ? styles.selectedChoice : undefined}
                        aria-pressed={answers.solution === option.label}
                        onClick={() => updateAnswer("solution", option.label)}
                      >
                        <Icon aria-hidden="true" /><span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {step === 1 ? (
                <div className={styles.processOptions} role="radiogroup" aria-label={QUESTIONS[1].title}>
                  {PROCESS_OPTIONS.map((option) => (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={answers.process === option}
                      className={answers.process === option ? styles.selectedChoice : undefined}
                      key={option}
                      onClick={() => updateAnswer("process", option)}
                    >
                      <span aria-hidden="true" />{option}
                    </button>
                  ))}
                </div>
              ) : null}

              {step === 2 ? (
                <label className={styles.enquiryField}>
                  <span className={styles.srOnly}>Tell us a little more</span>
                  <textarea value={answers.details} onChange={(event) => updateAnswer("details", event.target.value)} placeholder="I'd like to..." rows={6} required autoFocus />
                </label>
              ) : null}

              {step === 3 ? (
                <label className={styles.enquiryField}>
                  <span>Name</span>
                  <input value={answers.name} onChange={(event) => updateAnswer("name", event.target.value)} autoComplete="name" required autoFocus />
                </label>
              ) : null}

              {step === 4 ? (
                <label className={styles.enquiryField}>
                  <span>Email address</span>
                  <input value={answers.email} onChange={(event) => updateAnswer("email", event.target.value)} type="email" inputMode="email" autoComplete="email" aria-invalid={answers.email.length > 0 && !emailIsValid(answers.email)} required autoFocus />
                  {answers.email.length > 0 && !emailIsValid(answers.email) ? <small>Enter a valid email address.</small> : null}
                </label>
              ) : null}

              <div className={styles.enquiryActions}>
                {step > 0 ? <button type="button" className={styles.backButton} onClick={() => setStep((current) => current - 1)}><ArrowLeft aria-hidden="true" /> Back</button> : <span />}
                {step < QUESTIONS.length - 1 ? (
                  <button type="button" className={styles.nextButton} disabled={!stepIsValid} onClick={() => setStep((current) => current + 1)}>Next <ArrowRight aria-hidden="true" /></button>
                ) : (
                  <button type="submit" className={styles.nextButton} disabled={!stepIsValid || status === "submitting"}>{status === "submitting" ? "Sending…" : "Send enquiry"}<ArrowRight aria-hidden="true" /></button>
                )}
              </div>

              {status === "error" ? (
                <p className={styles.enquiryError} role="alert">Something went wrong while sending your enquiry. Please try again or <a href={`mailto:${SITE.email}`}>contact us directly</a>.</p>
              ) : null}
            </div>
          )}

          <input type="hidden" name={GOOGLE_FORM.fields.fullName.entryId} value={answers.name} />
          <input type="hidden" name={GOOGLE_FORM.fields.email.entryId} value={answers.email} />
          <input type="hidden" name={GOOGLE_FORM.fields.company.entryId} value="Homepage enquiry" />
          <input type="hidden" name={GOOGLE_FORM.fields.service.entryId} value={selectedService} />
          <input type="hidden" name={GOOGLE_FORM.fields.project.entryId} value={projectSummary} />
          <input type="hidden" name={GOOGLE_FORM.fields.additional.entryId} value={`Selected solution: ${answers.solution}`} />
          <label className={styles.honeypot} aria-hidden="true">Leave this field empty<input ref={honeypotRef} type="text" tabIndex={-1} autoComplete="off" /></label>
        </form>

        <iframe className={styles.submissionFrame} name={GOOGLE_FORM.target} src="about:blank" title="Homepage enquiry submission response" tabIndex={-1} aria-hidden="true" onLoad={handleIframeLoad} onError={failSubmission} />

        <p className={styles.directContact}>Prefer to contact us directly? <a href={getSitePath("/contact")}>Contact us.</a></p>

        <div className={styles.faqArea}>
          <button type="button" className={styles.faqToggle} aria-expanded={faqOpen} aria-controls="homepage-faq-panel" onClick={() => setFaqOpen((current) => !current)}>
            <span><HelpCircle aria-hidden="true" />Frequently asked questions</span><ChevronDown aria-hidden="true" />
          </button>
          {faqOpen ? (
            <section className={styles.faqPanel} id="homepage-faq-panel" aria-label="Frequently asked questions">
              <div className={styles.faqPanelHeader}><h3>Frequently asked questions</h3><button type="button" onClick={() => setFaqOpen(false)} aria-label="Close frequently asked questions"><X aria-hidden="true" /></button></div>
              <div className={styles.faqList}>
                {FAQS.map((faq, index) => (
                  <article key={faq.question}>
                    <button type="button" aria-expanded={activeFaq === index} aria-controls={`homepage-faq-answer-${index}`} onClick={() => setActiveFaq((current) => current === index ? null : index)}>
                      <span>{faq.question}</span><ChevronDown aria-hidden="true" />
                    </button>
                    {activeFaq === index ? <p id={`homepage-faq-answer-${index}`}>{faq.answer}</p> : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </section>
  );
}
