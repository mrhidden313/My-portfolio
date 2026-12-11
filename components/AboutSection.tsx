"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Code, Server, Video, TrendingUp } from "lucide-react";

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
    title: "Graphic Design & Video Editing",
    desc: "Brand identity, motion graphics, and video content for digital platforms.",
    icon: Video,
  },
  {
    title: "Growth & Automation Systems",
    desc: "Custom WhatsApp CRM bots, automated background tasks & SSH pipelines",
    icon: Server,
  },
];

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

        {/* Right side: a clear summary of how I work */}
        <motion.div 
          initial={{ opacity: 0, x: 70, scale: 0.88 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="p-8 md:p-10 rounded-3xl bg-white/80 dark:bg-zinc-900/60 border border-neutral-200 dark:border-white/10 shadow-sm backdrop-blur-xl">
            <span className="text-xs font-black tracking-[0.2em] uppercase text-[#16a34a] dark:text-[#22c55e]">How I work</span>
            <h3 className="mt-4 text-2xl md:text-3xl font-black text-black dark:text-white">Built around your business.</h3>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
              I work with businesses to understand their goals, then design and build websites, web apps, and automation that fit the work they need done.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Websites", "Web apps", "Automation"].map((item) => (
                <span key={item} className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-sm font-semibold text-neutral-700 dark:text-neutral-300">{item}</span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
