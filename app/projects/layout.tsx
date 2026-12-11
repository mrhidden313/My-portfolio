import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Web Development Projects | Farman Khan",
  "Explore selected websites, web applications, APIs, and automation projects built by full-stack developer Farman Khan.",
  "/projects",
);

export default function ProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

