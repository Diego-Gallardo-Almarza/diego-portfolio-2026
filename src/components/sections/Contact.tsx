"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-2xl mx-auto text-center" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-white mb-6"
        >
          ¿Hablamos?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-neutral-400 mb-10 text-lg"
        >
          Estoy disponible para proyectos freelance y oportunidades de trabajo.
          Si tienes una idea o propuesta, no dudes en escribirme.
        </motion.p>
        <motion.a
          href="mailto:tu@email.com"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block px-8 py-4 rounded-lg border border-emerald-400 text-emerald-400 font-semibold hover:bg-emerald-400/10 transition-colors duration-200"
        >
          Enviar mensaje
        </motion.a>
      </div>
    </section>
  );
}
