"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { PERSON_NAME } from "@/lib/site";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface HalftoneWordmarkFooterProps {
  wordmark: string;
  label: string;
  meta: string;
  columns: FooterColumn[];
  className?: string;
}

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function HalftoneCanvas({ wordmark }: { wordmark: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let pointerX = -10000;
    let pointerY = -10000;
    let animationFrame = 0;
    let dots: Dot[] = [];

    const layout = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      const mask = document.createElement("canvas");
      mask.width = Math.ceil(width);
      mask.height = Math.ceil(height);
      const maskContext = mask.getContext("2d", { willReadFrequently: true });
      if (!maskContext) return;

      const fontSize = Math.min(height * 1.2, width / (wordmark.length * 0.62));
      maskContext.font = `900 ${fontSize}px Arial, Helvetica, sans-serif`;
      maskContext.textAlign = "center";
      maskContext.textBaseline = "alphabetic";
      maskContext.fillStyle = "#fff";
      maskContext.fillText(wordmark, width / 2, height + fontSize * 0.18);
      const maskData = maskContext.getImageData(0, 0, mask.width, mask.height).data;

      const gap = 6;
      const nextDots: Dot[] = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const sampleX = Math.min(mask.width - 1, Math.floor(x + gap / 2));
          const sampleY = Math.min(mask.height - 1, Math.floor(y + gap / 2));
          const coverage = maskData[(sampleY * mask.width + sampleX) * 4 + 3] / 255;
          if (coverage < 0.08) continue;
          nextDots.push({
            homeX: x + gap / 2,
            homeY: y + gap / 2,
            x: x + gap / 2,
            y: y + gap / 2,
            vx: 0,
            vy: 0,
            radius: Math.sqrt(coverage) * gap * 0.56,
          });
        }
      }
      dots = nextDots;
      draw(false);
    };

    const draw = (animateDots: boolean) => {
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
      let moving = false;

      for (const dot of dots) {
        if (animateDots) {
          const radius = 82;
          if (reducedMotion) {
            // Keep the pointer interaction available for reduced-motion users,
            // but make it direct: no spring or continuing animation frames.
            const dx = dot.homeX - pointerX;
            const dy = dot.homeY - pointerY;
            const distanceSquared = dx * dx + dy * dy;
            if (distanceSquared < radius * radius) {
              const distance = Math.sqrt(distanceSquared) + 0.001;
              const displacement = (1 - distance / radius) * 18;
              dot.x = dot.homeX + (dx / distance) * displacement;
              dot.y = dot.homeY + (dy / distance) * displacement;
            } else {
              dot.x = dot.homeX;
              dot.y = dot.homeY;
            }
            dot.vx = 0;
            dot.vy = 0;
          } else {
            const dx = dot.x - pointerX;
            const dy = dot.y - pointerY;
            const distanceSquared = dx * dx + dy * dy;
            if (distanceSquared < radius * radius) {
              const distance = Math.sqrt(distanceSquared) + 0.001;
              const force = (1 - distance / radius) * 2.5;
              dot.vx += (dx / distance) * force;
              dot.vy += (dy / distance) * force;
            }
            dot.vx = (dot.vx + (dot.homeX - dot.x) * 0.055) * 0.84;
            dot.vy = (dot.vy + (dot.homeY - dot.y) * 0.055) * 0.84;
            dot.x += dot.vx;
            dot.y += dot.vy;
            moving ||= Math.abs(dot.vx) + Math.abs(dot.vy) > 0.025 || Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY) > 0.08;
          }
        }

        const displaced = Math.min(1, Math.hypot(dot.x - dot.homeX, dot.y - dot.homeY) / 30);
        const red = Math.round(228 + (34 - 228) * displaced);
        const green = Math.round(236 + (197 - 236) * displaced);
        const blue = Math.round(229 + (94 - 229) * displaced);
        context.fillStyle = displaced > 0.02 ? `rgb(${red}, ${green}, ${blue})` : "#e4ece5";
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fill();
      }

      if (moving && !animationFrame) {
        animationFrame = window.requestAnimationFrame(() => {
          animationFrame = 0;
          draw(true);
        });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      draw(true);
    };
    const onPointerLeave = () => {
      pointerX = -10000;
      pointerY = -10000;
      draw(true);
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [wordmark]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[58%] w-full" />;
}

export default function HalftoneWordmarkFooter({
  wordmark,
  label,
  meta,
  columns,
  className = "",
}: HalftoneWordmarkFooterProps) {
  return (
    <footer className={`relative isolate h-[540px] w-full overflow-hidden bg-[#080b09] text-[#e4ece5] ${className}`}>
      <HalftoneCanvas wordmark={wordmark} />
      <span className="sr-only">{wordmark} — {label}</span>

      <div className="relative z-10 grid grid-cols-2 gap-x-5 gap-y-7 px-5 pt-8 font-mono text-[10px] uppercase leading-6 tracking-[0.16em] sm:px-8 md:grid-cols-[1.25fr_repeat(3,minmax(0,1fr))] md:gap-6 md:px-12 md:pt-10 md:text-[11px]">
        <div className="col-span-2 md:col-span-1">
          <strong className="block font-semibold tracking-[0.2em] text-white">{label}</strong>
          <span className="block text-[#a3afa6]">{meta}</span>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="min-w-0">
            <h2 className="mb-1 font-semibold text-[#a3afa6]">{column.title}</h2>
            <ul className="space-y-0.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-[#e4ece5]/85 underline-offset-4 transition-colors hover:text-[#22c55e] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22c55e]"
                  >
                    {link.label}
                    {link.href.startsWith("http") && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="absolute inset-x-5 bottom-4 z-10 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-[#a3afa6] sm:inset-x-8 md:inset-x-12">
        <span>© FKTECH · {PERSON_NAME}</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="transition-colors hover:text-[#22c55e] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22c55e]"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
