"use client";

import * as React from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Code, Server, TrendingUp, Terminal } from "lucide-react";

const services = [
  {
    title: "Website & App Development",
    desc: "Responsive websites and web apps built with modern frontend tools.",
    icon: Code,
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Search-friendly site structure, useful content, and clear paths for prospective customers.",
    icon: TrendingUp,
  },
  {
    title: "Growth & Automation Systems",
    desc: "Custom WhatsApp CRM bots, automated background tasks & SSH pipelines",
    icon: Server,
  },
];

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (latest) => Math.round(latest));

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.5, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [count, inView, value]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-zinc-900/60 sm:p-6"
    >
      <span className="absolute left-0 top-0 h-full w-1 bg-[#22c55e]" />
      <div className="text-4xl font-black tracking-tight text-[#16a34a] dark:text-[#22c55e] sm:text-5xl">
        <motion.span>{roundedCount}</motion.span>{suffix}
      </div>
      <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-neutral-600 dark:text-neutral-300 sm:text-sm">{label}</p>
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="w-full py-28 px-4 md:px-10 max-w-[1450px] mx-auto overflow-hidden transition-colors duration-500">
      {/* Top Section Header (`+20% stronger entrance & +30% hover title highlight`) */}
      <motion.div 
        initial={{ opacity: 0, y: 70, scale: 0.85 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 group/title cursor-pointer"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-1.5 bg-[#16a34a] dark:bg-[#22c55e] rounded-full dark:shadow-[0_0_15px_#22c55e] group-hover/title:w-20 transition-all duration-300" />
          <span className="text-xs md:text-sm font-black text-[#16a34a] dark:text-[#22c55e] tracking-widest uppercase">
            WEB & SOFTWARE DEVELOPMENT
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-black dark:text-white group-hover/title:text-[#16a34a] dark:group-hover/title:text-[#22c55e] transition-colors duration-300">
          What I Build &{" "}
          <span className="text-[#16a34a] dark:text-[#22c55e] dark:drop-shadow-[0_0_20px_rgba(34,197,94,0.6)]">
            How I Help.
          </span>
        </h2>
      </motion.div>

      {/* Main Split Grid: Left Services directly alongside (`ke samne`) Right Stat Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side (Columns 1-6): Vertical Services with +30% Stronger Hover Dynamics */}
        <motion.div 
          initial={{ opacity: 0, x: -70, scale: 0.88 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative pl-10 border-l-4 border-[#16a34a]/40 dark:border-[#22c55e]/50 space-y-8"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.16, duration: 0.7 }}
                whileHover={{ scale: 1.08, x: 18 }}
                className="relative flex items-start gap-6 group cursor-pointer p-6 rounded-3xl border border-transparent hover:border-[#16a34a]/60 dark:hover:border-[#22c55e]/60 bg-transparent hover:bg-white/90 dark:hover:bg-zinc-900/90 shadow-none hover:shadow-xl dark:hover:shadow-[0_15px_45px_rgba(34,197,94,0.3)] transition-all duration-300 backdrop-blur-xl"
              >
                {/* Glowing Green Timeline Dot (`Massive 2.0x scale on hover`) */}
                <span className="absolute -left-[46px] top-10 w-4 h-4 rounded-full bg-[#16a34a] dark:bg-[#22c55e] dark:shadow-[0_0_20px_#22c55e] ring-4 ring-background dark:ring-zinc-950 group-hover:scale-200 transition-transform duration-300" />

                {/* Icon Box (`+30% scale to 1.25x and neon green fill on hover`) */}
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-white/15 flex items-center justify-center text-[#16a34a] dark:text-[#22c55e] group-hover:scale-125 group-hover:bg-[#16a34a] dark:group-hover:bg-[#22c55e] group-hover:text-white dark:group-hover:text-black shadow-sm hover:shadow-md dark:group-hover:shadow-[0_0_35px_rgba(34,197,94,1)] transition-all duration-300 shrink-0 mt-1">
                  <Icon className="w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-black tracking-tight text-black dark:text-white group-hover:text-[#16a34a] dark:group-hover:text-[#22c55e] group-hover:translate-x-2 transition-all duration-300 inline-block drop-shadow-sm dark:group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm md:text-base font-bold text-neutral-600 dark:text-neutral-400 group-hover:text-black dark:group-hover:text-neutral-100 group-hover:translate-x-2 transition-all duration-300">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Right side: animated proof points and terminal-style workflow */}
        <motion.div 
          initial={{ opacity: 0, x: 70, scale: 0.88 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <AnimatedStat value={5} suffix="+" label="Projects delivered" />
            <AnimatedStat value={3} suffix="+" label="Years experience" />
          </div>

          <motion.div
            initial={{ y: 28 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 overflow-hidden rounded-3xl border border-neutral-200 bg-white/85 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/90"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-white/10 sm:px-6">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-wide text-neutral-500 dark:text-neutral-400">farman@studio: ~/how-i-work</span>
              <Terminal className="h-4 w-4 text-[#16a34a] dark:text-[#22c55e]" aria-hidden="true" />
            </div>

            <div className="space-y-4 px-5 py-6 font-mono text-xs sm:px-6 sm:py-7 sm:text-sm">
              <motion.p initial={{ x: -14 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="text-neutral-500 dark:text-neutral-400">
                <span className="text-[#16a34a] dark:text-[#22c55e]">$</span> workflow --start
              </motion.p>
              <motion.div initial={{ x: -14 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ delay: 0.18, duration: 0.55 }} className="border-l-2 border-[#22c55e]/50 pl-4">
                <p className="font-bold text-black dark:text-white">First, understand the business.</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
                  I work with businesses to understand their goals, then build websites, web apps, and automation around the work they need done.
                </p>
              </motion.div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-neutral-200 pt-4 text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:border-white/10 dark:text-neutral-400 sm:text-xs">
                <span><b className="text-[#16a34a] dark:text-[#22c55e]">01</b> Discover</span>
                <span><b className="text-[#16a34a] dark:text-[#22c55e]">02</b> Build</span>
                <span><b className="text-[#16a34a] dark:text-[#22c55e]">03</b> Improve</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
