"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const coreStack = ["Python", "SQL", "Data Science", "Web Development"];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* ── Left column — Visual card ── */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative h-[520px] md:h-[600px] rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary via-violet-700 to-indigo-800 flex flex-col justify-between p-8 shadow-2xl"
        >
          {/* Decorative blobs */}
          <div className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full bg-indigo-400/20 blur-2xl pointer-events-none" />

          {/* Top badge */}
          <span className="relative z-10 self-start text-xs font-mono tracking-widest text-white/60 uppercase border border-white/20 rounded-full px-4 py-1.5 bg-white/5 backdrop-blur-sm">
            Data Engineer
          </span>

          {/* Center figure placeholder */}
          <div className="relative z-10 flex-1 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <svg
                className="w-20 h-20 text-white/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </div>

          {/* Bottom pill */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-mono tracking-widest uppercase text-white/90 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5">
              A GLIMPSE INTO MY ANALYTICAL WORLD
            </span>
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 ml-3">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 17L17 7M17 7H7m10 0v10"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* ── Right column — Text ── */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
          className="flex flex-col gap-8"
        >
          {/* Label */}
          <p className="text-xs font-mono tracking-widest text-primary uppercase">
            Sobre mí
          </p>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
            Data is not
            <br />
            <span className="text-foreground/40">just numbers</span>
          </h2>

          {/* Bio */}
          <p className="text-foreground/60 text-base leading-relaxed">
            Soy Diego, Ingeniero Civil Industrial radicado en Chile. Me
            especializo en transformar la complejidad en claridad. Mi enfoque
            combina el rigor y la visión estratégica de la ingeniería con el
            poder analítico de la ciencia de datos. Ya sea construyendo modelos
            predictivos, optimizando bases de datos o diseñando interfaces, mi
            objetivo es crear soluciones que generen un impacto real.
          </p>

          {/* Core Stack */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-mono tracking-widest text-foreground/40 uppercase">
              Core Stack
            </p>
            <ul className="flex flex-wrap gap-2">
              {coreStack.map((item) => (
                <li
                  key={item}
                  className="text-sm font-mono px-4 py-2 rounded-full border border-border text-foreground/70 bg-muted hover:border-primary/50 hover:text-foreground transition-colors duration-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 pt-4 border-t border-border">
            {[
              { value: "3+", label: "Años de experiencia" },
              { value: "20+", label: "Proyectos completados" },
              { value: "10+", label: "Tecnologías dominadas" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl font-black text-foreground">
                  {stat.value}
                </span>
                <span className="text-xs text-foreground/40 leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
