import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  `Contact ${PERSON_NAME} | Start a Project`,
  `Contact ${PERSON_NAME} about a website, web application, API, or automation project. Send a project enquiry by email or WhatsApp.`,
  "/contact",
);

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

