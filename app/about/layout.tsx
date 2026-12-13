import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  `About ${PERSON_NAME} | Full-Stack Developer`,
  `Learn about ${PERSON_NAME}, a full-stack developer building business websites, web applications, APIs, and workflow automation.`,
  "/about",
);

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

