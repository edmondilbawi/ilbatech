import { GOOGLE_FORM } from "../config/google-form.ts";

export type HomepageEnquiryAnswers = {
  solution: string;
  process: string;
  details: string;
  name: string;
  email: string;
};

export const HOMEPAGE_SOLUTIONS = [
  { label: "A personal or business portfolio.", service: "Website Development" },
  { label: "A website.", service: "Website Development" },
  {
    label: "A custom business system.",
    service: "Not sure, I need advice",
  },
  { label: "A mobile app.", service: "Mobile Application" },
  { label: "AI & Automation.", service: "AI & Task Automation" },
  { label: "I'm not sure yet.", service: "Not sure, I need advice" },
] as const;

export const HOMEPAGE_PROCESS_OPTIONS = [
  "I'm exploring my options.",
  "I have a general direction.",
  "I know what I need.",
  "I'm ready to get started.",
] as const;

const emailIsValid = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function prepareHomepageEnquirySubmission(
  answers: HomepageEnquiryAnswers,
) {
  const solution = HOMEPAGE_SOLUTIONS.find(
    (option) => option.label === answers.solution,
  );
  const process = HOMEPAGE_PROCESS_OPTIONS.find(
    (option) => option === answers.process,
  );
  const name = answers.name.trim().replace(/\s+/g, " ");
  const email = answers.email.trim();
  const details = answers.details.trim().replace(/\r\n?/g, "\n");

  if (!solution || !process || !details || !name || !emailIsValid(email)) {
    return null;
  }

  return {
    firstName: name.split(" ")[0],
    fields: {
      [GOOGLE_FORM.fields.fullName.entryId]: name,
      [GOOGLE_FORM.fields.email.entryId]: email,
      [GOOGLE_FORM.fields.company.entryId]: "Homepage enquiry",
      [GOOGLE_FORM.fields.service.entryId]: solution.service,
      [GOOGLE_FORM.fields.project.entryId]:
        `Process stage: ${process}\n\nProject idea or challenge: ${details}`,
      [GOOGLE_FORM.fields.additional.entryId]:
        `Selected solution: ${solution.label}`,
    },
  };
}
