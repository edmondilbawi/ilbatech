export type HomepageEnquiryAnswers = {
  solution: string;
  process: string;
  details: string;
  name: string;
  email: string;
};

type GoogleFormFields = Record<
  "fullName" | "email" | "company" | "service" | "project" | "additional",
  { entryId: string }
>;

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
  googleFormFields: GoogleFormFields,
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
      [googleFormFields.fullName.entryId]: name,
      [googleFormFields.email.entryId]: email,
      [googleFormFields.company.entryId]: "Homepage enquiry",
      [googleFormFields.service.entryId]: solution.service,
      [googleFormFields.project.entryId]:
        `Process stage: ${process}\n\nProject idea or challenge: ${details}`,
      [googleFormFields.additional.entryId]:
        `Selected solution: ${solution.label}`,
    },
  };
}
