"use client";

import { type SyntheticEvent, useEffect, useRef, useState } from "react";
import { GOOGLE_FORM } from "@/config/google-form";

export type GoogleFormSubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error";

export const GOOGLE_FORM_TRANSPORT = {
  action: GOOGLE_FORM.actionUrl,
  method: "POST",
  target: GOOGLE_FORM.target,
  noValidate: true,
} as const;

const SUBMISSION_TIMEOUT_MS = 20_000;

export function useGoogleFormSubmission(onSubmitted?: () => void) {
  const [status, setStatus] = useState<GoogleFormSubmissionStatus>("idle");
  const pendingRef = useRef(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const failSubmission = () => {
    if (!pendingRef.current) return;
    pendingRef.current = false;
    window.clearTimeout(timeoutRef.current);
    setStatus("error");
  };

  const finishSubmission = () => {
    pendingRef.current = false;
    window.clearTimeout(timeoutRef.current);
    onSubmitted?.();
    setStatus("success");
  };

  const startSubmission = () => {
    if (pendingRef.current) return false;
    pendingRef.current = true;
    setStatus("submitting");
    timeoutRef.current = window.setTimeout(
      failSubmission,
      SUBMISSION_TIMEOUT_MS,
    );
    return true;
  };

  const handleIframeLoad = (event: SyntheticEvent<HTMLIFrameElement>) => {
    if (!pendingRef.current) return;

    try {
      const iframeUrl = event.currentTarget.contentWindow?.location.href;
      if (!iframeUrl || iframeUrl === "about:blank") return;
    } catch {
      finishSubmission();
      return;
    }

    finishSubmission();
  };

  const clearSubmissionError = () => {
    if (status === "error") setStatus("idle");
  };

  return {
    status,
    startSubmission,
    finishSubmission,
    failSubmission,
    handleIframeLoad,
    clearSubmissionError,
  };
}
