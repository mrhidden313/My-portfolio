"use client";

import * as React from "react";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowRight, CheckCircle2, PhoneCall, FileDown } from "lucide-react";
import Link from "next/link";
import emailjs from '@emailjs/browser';

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // EmailJS credentials
    const serviceID = "service_b6pe05t";
    const templateID = "template_87t4l8c";
    const publicKey = "N9nRq4DxLG8qQmy0t";

    if (!formRef.current) return;

    emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
      .then((result) => {
          setIsSubmitting(false);
          setIsSuccess(true);
          formRef.current?.reset();
          
          setTimeout(() => setIsSuccess(false), 5000);
      }, (error) => {
          setIsSubmitting(false);
          alert("Failed to send message: " + error.text);
      });
  };

  return (
    <main className="min-h-screen bg-transparent text-black dark:text-white relative selection:bg-[#22c55e]/30 pt-24 md:pt-32 pb-24 font-sans overflow-hidden">
      
      {/* ── BACKGROUND GLOWS ── */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.08)_0%,transparent_70%)] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.05)_0%,transparent_70%)] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 max-w-[1450px] mx-auto px-4 md:px-10">
        
        {/* ── HEADER ── */}
        <div className="mb-16 md:mb-24 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-[#22c55e] uppercase">
                Let&apos;s Talk
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-black dark:text-white leading-tight mb-6">
              Get in <span className="text-[#22c55e] drop-shadow-[0_0_25px_rgba(34,197,94,0.4)]">Touch.</span>
            </h1>
            
            <p className="text-neutral-600 dark:text-neutral-400 text-base sm:text-lg font-light leading-relaxed">
              Have a project in mind, need a full-stack developer, or just want to chat about tech? Drop a message below or connect directly for a 1:1 architecture call.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
          
          {/* ── CONTACT INFO (Left Side) ── */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-5 sm:gap-6"
          >
            {[
              { icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Email", info: "farmanwrites10@gmail.com", link: "mailto:farmanwrites10@gmail.com" },
              { icon: <Phone className="w-5 h-5 sm:w-6 sm:h-6" />, title: "WhatsApp", info: "+92 329 9736086", link: "https://wa.me/923299736086" },
              { icon: <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />, title: "Location", info: "Remote / Global", link: null },
            ].map((item, i) => {
              const content = (
                <>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e] group-hover:scale-110 group-hover:bg-[#22c55e] group-hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.1)] shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">{item.title}</h3>
                  <p className="text-sm sm:text-lg font-medium text-black dark:text-white group-hover:text-[#22c55e] transition-colors truncate sm:whitespace-normal">{item.info}</p>
                </div>
                </>
              );
              const className = "group flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-white/[0.02] border border-neutral-200 dark:border-white/10 transition-all duration-300";

              return item.link ? (
                <a key={i} href={item.link} className={`${className} hover:border-[#22c55e]/30 hover:bg-[#22c55e]/5`}>
                  {content}
                </a>
              ) : (
                <div key={i} className={className}>{content}</div>
              );
            })}

            {/* ── CV / RESUME DOWNLOAD CARD ── */}
            <a 
              href="/Farman_Khan_Resume.pdf"
              download="Farman_Khan_Resume.pdf"
              className="group flex items-center gap-4 sm:gap-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#22c55e]/15 via-white/[0.03] to-[#16a34a]/10 border border-[#22c55e]/40 hover:border-[#22c55e] hover:shadow-[0_0_30px_rgba(34,197,94,0.35)] transition-all duration-300 cursor-pointer"
              title="Download Farman Khan Executive CV"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#22c55e] flex items-center justify-center text-black group-hover:scale-110 shadow-lg shrink-0 transition-transform">
                <FileDown className="w-6 h-6 font-black" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] sm:text-xs font-bold text-[#16a34a] dark:text-[#22c55e] uppercase tracking-wider">Official Document</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#22c55e]/20 text-[#22c55e] font-mono font-bold">PDF</span>
                </div>
                <h4 className="text-sm sm:text-base font-black text-black dark:text-white group-hover:text-[#22c55e] transition-colors">Download Resume / CV</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">Resume and experience details in PDF</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#22c55e] group-hover:translate-x-1.5 transition-transform" />
            </a>

            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#22c55e]/10 via-zinc-900/40 to-transparent border border-[#22c55e]/20 relative overflow-hidden group hover:border-[#22c55e]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]">
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 p-4 opacity-10 text-[#22c55e] group-hover:opacity-30 group-hover:scale-110 transition-all duration-500"
              >
                <Send className="w-20 h-20 sm:w-24 sm:h-24 rotate-12" />
              </motion.div>
              <h3 className="text-lg sm:text-xl font-bold text-black dark:text-white mb-2 relative z-10 group-hover:text-[#22c55e] transition-colors">Freelance Status</h3>
              <p className="text-neutral-600 dark:text-neutral-400 font-light relative z-10 mb-5 text-sm sm:text-base">Available to discuss websites, web apps, and automation projects.</p>
              <Link href="/#projects" className="inline-flex items-center gap-2 text-[#22c55e] font-bold text-xs sm:text-sm uppercase tracking-wider hover:gap-4 transition-all relative z-10">
                View My Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* ── CONTACT FORM & 1:1 CALL (Right Side) ── */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7 lg:pl-10 flex flex-col gap-8"
          >
            {/* ── 1:1 CALL OPTION BANNER (DIRECT WHATSAPP DISCOVERY) ── */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border-2 border-[#22c55e]/50 shadow-[0_15px_45px_rgba(34,197,94,0.25)] relative overflow-hidden group">
              {/* Ambient Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.2)_0%,transparent_70%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#22c55e] text-xs font-bold uppercase tracking-widest mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-ping" />
                    Project Discussion on WhatsApp
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Message Farman Khan on WhatsApp
                  </h3>
                  <p className="text-neutral-300 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-md">
                    Send a WhatsApp message to discuss your project, website, or web app.
                  </p>
                  <div className="mt-4 flex items-center gap-2.5 text-white font-mono text-sm sm:text-base font-bold">
                    <div className="w-8 h-8 rounded-lg bg-[#22c55e]/20 flex items-center justify-center text-[#22c55e]">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <span className="tracking-wider">+92 329 9736086</span>
                  </div>
                </div>

                <a
                  href="https://wa.me/923299736086?text=Hi%20Farman,%20I%20would%20like%20to%20schedule%20a%201:1%20Discovery%20Call%20for%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#22c55e] hover:bg-[#16a34a] text-black font-black text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.5)] hover:scale-105 shrink-0"
                >
                  <PhoneCall className="w-5 h-5 fill-black" />
                  <span>Message on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* ── EMAIL FORM CONTAINER ── */}
            <div className="p-5 sm:p-8 md:p-10 rounded-3xl bg-white/70 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 backdrop-blur-xl shadow-2xl hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-500 hover:bg-white/80 dark:hover:bg-white/[0.03]">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-8 flex items-center gap-3">
                Send a Message <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }} className="inline-block">👋</motion.span>
              </h2>
              
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 group">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest pl-1 group-focus-within:text-[#22c55e] transition-colors">Your Name</label>
                    <input 
                      type="text" 
                      name="user_name"
                      required
                      placeholder="John Doe"
                      className="w-full bg-white dark:bg-black/40 border border-neutral-200 dark:border-white/10 rounded-xl px-5 py-4 text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-[#22c55e]/50 focus:ring-1 focus:ring-[#22c55e]/50 transition-all hover:border-[#22c55e]/30 shadow-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-2 group">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest pl-1 group-focus-within:text-[#22c55e] transition-colors">Your Email</label>
                    <input 
                      type="email" 
                      name="user_email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-white dark:bg-black/40 border border-neutral-200 dark:border-white/10 rounded-xl px-5 py-4 text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-[#22c55e]/50 focus:ring-1 focus:ring-[#22c55e]/50 transition-all hover:border-[#22c55e]/30 shadow-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 group">
                  <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest pl-1 group-focus-within:text-[#22c55e] transition-colors">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    placeholder="Project Inquiry / Job Offer"
                    className="w-full bg-white dark:bg-black/40 border border-neutral-200 dark:border-white/10 rounded-xl px-5 py-4 text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-[#22c55e]/50 focus:ring-1 focus:ring-[#22c55e]/50 transition-all hover:border-[#22c55e]/30 shadow-sm"
                  />
                </div>

                <div className="flex flex-col gap-2 group">
                  <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest pl-1 group-focus-within:text-[#22c55e] transition-colors">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="w-full bg-white dark:bg-black/40 border border-neutral-200 dark:border-white/10 rounded-xl px-5 py-4 text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-[#22c55e]/50 focus:ring-1 focus:ring-[#22c55e]/50 transition-all resize-none hover:border-[#22c55e]/30 shadow-sm"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className="mt-4 w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#22c55e] hover:bg-[#1eb355] text-black font-black uppercase tracking-widest text-sm transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" /> Sending...
                    </span>
                  ) : isSuccess ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Message Sent
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  )}
                </button>
                
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
