"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const blocks = [
  {
    id: "analytics",
    title: "Análisis & Inteligencia de Negocios",
    description:
      "Transformo datos crudos en métricas claras para la toma de decisiones estratégicas.",
    tags: ["SQL", "Power BI", "Excel Avanzado", "Looker Studio"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "datascience",
    title: "Ciencia de Datos & Modelos",
    description:
      "Desarrollo de modelos predictivos y análisis profundo para encontrar patrones ocultos.",
    tags: ["Python", "Pandas", "Machine Learning"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "web",
    title: "Desarrollo Web Moderno",
    description:
      "Creación de plataformas web ultra rápidas y dashboards interactivos a medida para tu empresa.",
    tags: ["Next.js", "React", "Tailwind CSS", "Figma"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">
            Stack
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
            Soluciones Integrales
            <br />
            <span className="text-foreground/30">De los Datos a la Web</span>
          </h2>
        </motion.div>

        {/* 3-column grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {blocks.map((block) => (
            <motion.div
              key={block.id}
              variants={cardVariants}
              className="flex flex-col gap-5 p-6 rounded-2xl bg-muted border border-border hover:border-primary/30 transition-colors duration-300"
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                {block.icon}
              </div>

              {/* Title + description */}
              <div className="flex flex-col gap-2">
                <h3 className="text-foreground font-bold text-base leading-snug">
                  {block.title}
                </h3>
                <p className="text-foreground/50 text-sm leading-relaxed">
                  {block.description}
                </p>
              </div>

              {/* Tags */}
              <ul className="flex flex-wrap gap-2 mt-auto pt-2">
                {block.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/20"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
