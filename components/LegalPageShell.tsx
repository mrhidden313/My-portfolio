import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PERSON_NAME } from "@/lib/site";

export function LegalPageShell({
  title,
  summary,
  children,
}: {
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-24 pt-32 text-black dark:text-white sm:px-6 md:px-10">
      <div className="pointer-events-none absolute right-0 top-16 -z-10 h-[480px] w-[480px] rounded-full bg-[#22c55e]/[0.07] blur-[120px]" />
      <article className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <Link href="/" className="inline-flex items-center gap-2 transition-colors hover:text-green-800 dark:hover:text-[#22c55e]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-neutral-700 dark:text-neutral-200">{title}</span>
        </nav>

        <header className="mb-12 border-b border-neutral-200 pb-8 dark:border-white/10">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-green-800 dark:text-[#22c55e]">FKTECH · INFORMATION</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">{summary}</p>
          <p className="mt-5 font-mono text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400">Last updated: 12 December 2026</p>
        </header>

        <div className="legal-copy space-y-9 text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:text-base">
          {children}
        </div>

        <p className="mt-14 border-t border-neutral-200 pt-6 text-sm text-neutral-600 dark:border-white/10 dark:text-neutral-400">
          Questions? <Link href="/contact" className="font-bold text-green-800 underline underline-offset-4 dark:text-[#22c55e]">Contact {PERSON_NAME}</Link>.
        </p>
      </article>
    </main>
  );
}

