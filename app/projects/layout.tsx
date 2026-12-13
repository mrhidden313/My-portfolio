import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  `Web Development Projects | ${PERSON_NAME}`,
  `Explore selected websites, web applications, APIs, and automation projects built by full-stack developer ${PERSON_NAME}.`,
  "/projects",
);

export default function ProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

