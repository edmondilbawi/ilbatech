import assert from "node:assert/strict";
import test from "node:test";
import { GOOGLE_FORM } from "../config/google-form.ts";
import {
  HOMEPAGE_PROCESS_OPTIONS,
  HOMEPAGE_SOLUTIONS,
  prepareHomepageEnquirySubmission,
  type HomepageEnquiryAnswers,
} from "./homepage-enquiry-submission.ts";

const VALID_ANSWERS: HomepageEnquiryAnswers = {
  solution: HOMEPAGE_SOLUTIONS[4].label,
  process: HOMEPAGE_PROCESS_OPTIONS[2],
  details: "  Automate our manual reporting.\r\nKeep an approval step.  ",
  name: "  Test   Person  ",
  email: "  test.person@example.com  ",
};

test("builds one normalized value for each of the six Google Form fields", () => {
  const submission = prepareHomepageEnquirySubmission(VALID_ANSWERS);

  assert.ok(submission);
  assert.equal(submission.firstName, "Test");
  assert.deepEqual(submission.fields, {
    [GOOGLE_FORM.fields.fullName.entryId]: "Test Person",
    [GOOGLE_FORM.fields.email.entryId]: "test.person@example.com",
    [GOOGLE_FORM.fields.company.entryId]: "Homepage enquiry",
    [GOOGLE_FORM.fields.service.entryId]: "AI & Task Automation",
    [GOOGLE_FORM.fields.project.entryId]:
      "Process stage: I know what I need.\n\nProject idea or challenge: Automate our manual reporting.\nKeep an approval step.",
    [GOOGLE_FORM.fields.additional.entryId]:
      "Selected solution: AI & Automation.",
  });
});

test("maps every homepage solution to a service accepted by Google Forms", () => {
  for (const solution of HOMEPAGE_SOLUTIONS) {
    const submission = prepareHomepageEnquirySubmission({
      ...VALID_ANSWERS,
      solution: solution.label,
    });

    assert.ok(submission);
    assert.ok(
      (GOOGLE_FORM.serviceOptions as readonly string[]).includes(
        submission.fields[GOOGLE_FORM.fields.service.entryId],
      ),
    );
  }
});

test("rejects missing, unknown, or invalid answers", () => {
  const invalidAnswers: HomepageEnquiryAnswers[] = [
    { ...VALID_ANSWERS, solution: "" },
    { ...VALID_ANSWERS, solution: "Unknown solution" },
    { ...VALID_ANSWERS, process: "" },
    { ...VALID_ANSWERS, process: "Unknown process" },
    { ...VALID_ANSWERS, details: "   " },
    { ...VALID_ANSWERS, name: "   " },
    { ...VALID_ANSWERS, email: "not-an-email" },
  ];

  for (const answers of invalidAnswers) {
    assert.equal(prepareHomepageEnquirySubmission(answers), null);
  }
});
