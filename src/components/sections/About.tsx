"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-white mb-12 flex items-center gap-4"
        >
          <span className="text-emerald-400 font-mono text-xl">01.</span> Sobre mí
          <span className="flex-1 h-px bg-white/10 ml-4" />
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-neutral-400 space-y-4 text-lg leading-relaxed"
        >
          <p>
            Soy un desarrollador frontend apasionado por crear interfaces
            intuitivas y performantes. Me especializo en React y Next.js con
            un enfoque en accesibilidad y experiencia de usuario.
          </p>
          <p>
            Cuando no estoy programando, estoy explorando nuevas tecnologías,
            contribuyendo a proyectos open source o aprendiendo sobre diseño UI/UX.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
