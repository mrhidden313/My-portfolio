"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Qazi Cola",
    category: "E-Commerce & Purpose Brand Portal",
    description: "A brand and e-commerce website for Qazi Cola, built to present the product, brand story, and shopping experience across screen sizes.",
    image: "/project-qazicola.webp",
    link: "https://qazicola.com",
    langIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
    ]
  },
  {
    title: "Instant Growth Agency",
    category: "Digital Agency & Engineering Portal",
    description: "A website for Instant Growth Digital Agency, designed to introduce its services and guide prospective clients to get in touch.",
    image: "/project-instantgrowth.webp",
    link: "https://instantgrowthdigitalagency.com",
    langIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg"
    ]
  },
  {
    title: "MJ Group of Companies",
    category: "Real Estate Corporate Portal",
    description: "A corporate website for MJ Group of Companies, with responsive company information, property listings, and enquiry paths.",
    image: "/project-mjmarketing.webp",
    link: "https://mjmarketingofficial.com",
    langIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg"
    ]
  },
  {
    title: "InstantFlow SAAS",
    category: "DevOps & WhatsApp Automation",
    description: "A WhatsApp automation and CRM platform built around Node.js, Ruby on Rails, Baileys, and Docker, connecting messaging workflows with business operations.",
    image: "/project-instantflow.webp",
    link: "https://instantflow.online",
    langIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rails/rails-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
    ]
  },
  {
    title: "Markhor Energy Drink",
    category: "3D Branding & Landing Page",
    description: "A product landing page for Markhor Energy Drink, using 3D visuals and motion to present the brand and product.",
    image: "/project-markhor-energy.webp",
    link: "https://markhurenergydrink.vercel.app/",
    langIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg"
    ]
  }
];

type Project = (typeof projects)[number];

const stickyTopFor = (index: number) => 92 + index * 16;

function ProjectCard({ item, index }: { item: Project; index: number }) {
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const stickyTop = stickyTopFor(index);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: anchorRef,
    offset: ["start end", `start ${stickyTop + 48}px`],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 58,
    damping: 24,
    mass: 0.8,
  });
  const y = useTransform(smoothProgress, [0, 1], [150, 0]);

  return (
    <>
      {/* This marker stays in normal flow even when the card sticks to the viewport. */}
      <div
        ref={anchorRef}
        data-project-stop
        aria-hidden="true"
        className={index === 0 ? "h-0" : "mt-8 h-0 md:mt-10"}
      />
      <div
        data-project-card
        style={{ top: stickyTop, zIndex: index + 1 }}
        className="group sticky"
      >
        <motion.div
          style={{ y: reduceMotion ? 0 : y }}
          className="flex flex-col bg-white/5 dark:bg-zinc-900/40 backdrop-blur-xl border border-neutral-200 dark:border-white/10 rounded-3xl overflow-hidden transition-[border-color,box-shadow] duration-500 hover:border-[#22c55e]/60 dark:hover:border-[#22c55e]/60 hover:shadow-[0_0_50px_rgba(34,197,94,0.15)] dark:hover:shadow-[0_0_80px_rgba(34,197,94,0.2)]"
        >
          {/* Cinematic Glow Inside Card */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* Image Section */}
          <div className="relative w-full aspect-video overflow-hidden bg-neutral-100 dark:bg-zinc-950">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-3 top-3 z-10 sm:inset-x-5 sm:top-5 md:inset-x-8 md:top-8">
              <div className="rounded-2xl border border-white/20 bg-zinc-950/65 p-3 shadow-[0_16px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-4 md:p-5">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <h3 className="min-w-0 flex-1 truncate text-sm font-black text-white transition-colors duration-500 group-hover:text-[#22c55e] sm:text-2xl md:text-4xl">
                    {item.title}
                  </h3>

                  <div className="flex shrink-0 items-center justify-center gap-1 sm:gap-2">
                    {item.langIcons.map((iconSrc, i) => (
                      <div
                        key={i}
                        className="flex h-5 w-5 items-center justify-center rounded-md border border-white/20 bg-white/10 p-0.5 backdrop-blur-md transition-colors duration-500 group-hover:border-[#22c55e]/60 sm:h-8 sm:w-8 sm:rounded-xl sm:p-1.5 md:h-10 md:w-10 md:p-2"
                      >
                        <img src={iconSrc} alt="" aria-hidden="true" className="h-full w-full object-contain drop-shadow-md" />
                      </div>
                    ))}
                  </div>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#22c55e] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-black transition-colors duration-300 hover:bg-white sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest"
                    >
                      <span className="sm:hidden">Visit</span>
                      <span className="hidden sm:inline">Visit Live Site</span>
                      <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex shrink-0 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-white/75 sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest">
                      Internal System
                    </span>
                  )}
                </div>

                <p className="mt-2 line-clamp-1 text-[10px] font-medium leading-relaxed text-white/80 sm:mt-3 sm:text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export function ProjectsSection() {
  const projectListRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const list = projectListRef.current;
    if (!list) return;

    const anchors = Array.from(list.querySelectorAll<HTMLElement>("[data-project-stop]"));
    const tolerance = 2; // Zoom and device pixel rounding can leave a fractional offset.
    const gesturePause = 180;
    let lastWheel = -Infinity;
    let pendingDelta = 0;
    let frame = 0;

    function cancelSlide() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastWheel = -Infinity;
      pendingDelta = 0;
    }

    function slideTo(target: number) {
      const from = window.scrollY;
      const start = performance.now();
      const duration = Math.min(850, 250 + Math.abs(target - from) * 1.2);

      function tick(now: number) {
        const t = Math.min(1, Math.max(0, now - start) / duration);
        const eased = (1 - Math.cos(Math.PI * t)) / 2;
        window.scrollTo({ top: from + (target - from) * eased, behavior: "instant" });
        frame = t < 1 ? window.requestAnimationFrame(tick) : 0;
      }

      frame = window.requestAnimationFrame(tick);
    }

    function handleWheel(event: WheelEvent) {
      if (
        event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) || document.body.style.overflow === "hidden"
      ) return;

      // Consume momentum through the end of the gesture, without queuing another card.
      const now = performance.now();
      const sameGesture = now - lastWheel < gesturePause;
      if (frame || (sameGesture && pendingDelta === 0)) {
        event.preventDefault();
        lastWheel = now;
        return;
      }

      if (!sameGesture) pendingDelta = 0;
      const y = window.scrollY;
      const stops = anchors.map((anchor, index) =>
        y + anchor.getBoundingClientRect().top - stickyTopFor(index)
      );
      const down = event.deltaY > 0;
      const target = down
        ? stops.find(stop => stop > y + tolerance)
        : stops.findLast(stop => stop < y - tolerance);
      if (target === undefined) return;

      // Allow normal scrolling in the intro and footer until a gesture reaches the stack.
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight
        : event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      const delta = event.deltaY * unit;
      if (down && y + delta < stops[0] - tolerance) return;
      if (!down && y + delta > stops[stops.length - 1] + tolerance) return;

      event.preventDefault();
      lastWheel = now;
      // Trackpads can start a deliberate scroll with several sub-pixel steps.
      pendingDelta = pendingDelta * delta > 0 ? pendingDelta + delta : delta;
      if (Math.abs(pendingDelta) < 2) return;
      pendingDelta = 0;
      slideTo(target);
    }

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("resize", cancelSlide);
    window.addEventListener("pointerdown", cancelSlide);
    window.addEventListener("keydown", cancelSlide);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", cancelSlide);
      window.removeEventListener("pointerdown", cancelSlide);
      window.removeEventListener("keydown", cancelSlide);
      cancelSlide();
    };
  }, []);

  return (
    <section id="projects" className="w-full py-24 px-4 md:px-10 max-w-[1450px] mx-auto overflow-x-clip">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-black dark:text-white uppercase leading-none">
            Selected <br className="hidden md:block"/>
            <span className="text-green-700 dark:text-[#22c55e]">Works</span>
          </h2>
          <p className="mt-4 text-neutral-700 dark:text-neutral-400 text-sm md:text-base max-w-md font-medium tracking-wide">
            A selection of websites and digital projects, with a short overview and a link to each live site.
          </p>
        </div>
      </motion.div>

      {/* One full-width landscape project per row */}
      <div ref={projectListRef} className="relative flex flex-col">
        {/* Ambient background glow for the project list */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#22c55e]/5 blur-[120px] pointer-events-none rounded-full" />

        {projects.map((item, idx) => (
          <ProjectCard key={item.title} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
