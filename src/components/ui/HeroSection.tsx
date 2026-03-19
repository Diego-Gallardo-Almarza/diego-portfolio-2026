"use client";

import { motion } from "framer-motion";
import AnimatedButton from "@/components/ui/AnimatedButton";

const navLinks = ["ABOUT", "WORK", "PORTFOLIO"];

const cardFloat = {
  y: [0, -10, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-background flex flex-col">

      {/* ── Navbar ── */}
      <header className="flex items-center justify-between px-8 py-5 z-20 relative">
        <span className="text-foreground font-black text-2xl tracking-tight uppercase">
          DG<span className="text-primary">.</span>
        </span>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xs font-medium tracking-widest text-foreground/60 hover:text-foreground transition-colors duration-200"
            >
              {link}
            </a>
          ))}
          <AnimatedButton className="text-xs tracking-widest rounded-full px-5 py-2">
            CONTACT
          </AnimatedButton>
        </nav>
      </header>

      {/* ── Hero body ── */}
      <div className="relative flex-1 flex flex-col justify-between overflow-hidden">

        {/* Giant headline — tarjetas fuera de este bloque para no tapar el texto */}
        <div className="px-4 pt-6 pb-0 select-none">
          <h1 className="text-[13vw] md:text-[12vw] font-black text-foreground leading-none tracking-tighter text-center uppercase">
            DATA &
          </h1>
          <h1 className="text-[13vw] md:text-[12vw] font-black text-foreground leading-none tracking-tighter text-center uppercase">
            ENGINEERING
          </h1>
        </div>

        {/* ── Floating cards — zona propia entre headline y footer ── */}
        <div className="flex-1 flex items-center justify-center gap-6 md:gap-10 pointer-events-none">

          {/* Card 1 — Living Color */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="origin-center"
            style={{ rotate: -8 }}
          >
            <motion.div
              animate={cardFloat}
              className="w-44 md:w-52 rounded-2xl overflow-hidden bg-muted border border-border shadow-2xl"
            >
              <div className="h-28 md:h-32 bg-gradient-to-br from-blue-400 via-cyan-300 to-indigo-500 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm" />
              </div>
              <div className="p-3">
                <p className="text-foreground font-bold text-sm uppercase tracking-wide">
                  Living Color
                </p>
                <p className="text-foreground/50 text-xs mt-1 leading-snug">
                  Connecting creativity and design to tell a story with bold, vibrant energy.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Card 2 — Inspired */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="origin-center mt-[-3rem]"
            style={{ rotate: 6 }}
          >
            <motion.div
              animate={{ ...cardFloat, y: [0, -12, 0] }}
              className="w-40 md:w-48 rounded-2xl overflow-hidden bg-muted border border-border shadow-2xl"
            >
              <div className="h-24 md:h-28 bg-gradient-to-br from-violet-600 via-purple-500 to-blue-700 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-400 opacity-80" />
              </div>
              <div className="p-3">
                <p className="text-foreground font-bold text-sm uppercase tracking-wide">
                  Inspired
                </p>
                <p className="text-foreground/50 text-xs mt-1 leading-snug">
                  Every project is a reflection of passion for creativity and innovation.
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* ── Footer row ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex items-end justify-between px-8 pb-8 pt-4"
        >
          <div>
            <p className="text-xs tracking-widest text-foreground/40 uppercase font-medium">
              Hi, I am Diego
            </p>
            <p className="text-xs tracking-widest text-foreground/40 uppercase font-medium">
              Full-Stack Developer
            </p>
          </div>
          <p className="text-xs tracking-widest text-foreground/40 uppercase font-medium">
            Since 2026
          </p>
        </motion.div>

      </div>
    </section>
  );
}
