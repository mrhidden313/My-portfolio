import Link from "next/link";
import { CompassIcon, HomeIcon } from "lucide-react";

export function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] w-full items-center justify-center overflow-hidden px-4 py-28 text-center text-black dark:text-white">
      <meta name="robots" content="noindex, nofollow" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(70vw,560px)] w-[min(70vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22c55e]/[0.08] blur-[110px]" />

      <div className="flex w-full max-w-2xl flex-col items-center">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#16a34a] dark:text-[#22c55e]">Page not found · 404</span>
        <h1 className="mt-4 bg-gradient-to-b from-black via-black/70 to-black/20 bg-clip-text text-[9rem] font-black leading-none tracking-[-0.1em] text-transparent dark:from-white dark:via-white/70 dark:to-white/20 sm:text-[13rem]">
          404
        </h1>
        <h2 className="-mt-2 text-2xl font-black sm:text-3xl">This page took a wrong turn.</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
          The page may have moved, or the link may be out of date. Head home or explore the selected work.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-11 items-center justify-center rounded-xl bg-[#22c55e] px-5 text-sm font-black text-black transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e]">
            <HomeIcon className="mr-2 h-4 w-4" aria-hidden="true" /> Go Home
          </Link>
          <Link href="/projects" className="inline-flex h-11 items-center justify-center rounded-xl border border-neutral-300 bg-white/70 px-5 text-sm font-bold text-black transition-colors hover:border-[#22c55e] hover:text-[#16a34a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e] dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:text-[#22c55e]">
            <CompassIcon className="mr-2 h-4 w-4" aria-hidden="true" /> Explore Projects
          </Link>
        </div>
      </div>
    </main>
  );
}

