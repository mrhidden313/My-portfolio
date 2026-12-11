import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Contact Farman Khan | Start a Project",
  "Contact Farman Khan about a website, web application, API, or automation project. Send a project enquiry by email or WhatsApp.",
  "/contact",
);

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

