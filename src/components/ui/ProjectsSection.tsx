"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: string;
  span?: "col" | "row" | "both";
}

const projects: Project[] = [
  {
    id: "1",
    title: "Predictive ML Model",
    description:
      "Pipeline end-to-end de machine learning para predecir churn de clientes con +91% de accuracy.",
    tags: ["Python", "Scikit-learn", "Pandas", "MLflow"],
    accent: "from-violet-600 to-indigo-700",
    span: "both",
  },
  {
    id: "2",
    title: "Data Visualization Dashboard",
    description:
      "Dashboard interactivo con KPIs en tiempo real conectado a BigQuery.",
    tags: ["Next.js", "D3.js", "BigQuery"],
    accent: "from-blue-600 to-cyan-500",
    span: "row",
  },
  {
    id: "3",
    title: "SQL Database Optimization",
    description:
      "Reducción del 70% en query time mediante indexación avanzada y particionado.",
    tags: ["PostgreSQL", "Redis", "SQL"],
    accent: "from-emerald-600 to-teal-500",
  },
  {
    id: "4",
    title: "ETL Data Pipeline",
    description:
      "Orquestación de pipelines batch/stream procesando 10M+ registros diarios.",
    tags: ["Apache Airflow", "Spark", "AWS S3"],
    accent: "from-orange-500 to-rose-600",
    span: "col",
  },
  {
    id: "5",
    title: "NLP Sentiment Analyzer",
    description:
      "Análisis de sentimientos en redes sociales usando transformers fine-tuned.",
    tags: ["Python", "HuggingFace", "FastAPI"],
    accent: "from-pink-600 to-fuchsia-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function BentoCard({ project }: { project: Project }) {
  const colSpan =
    project.span === "col" || project.span === "both" ? "md:col-span-2" : "";
  const rowSpan =
    project.span === "row" || project.span === "both" ? "md:row-span-2" : "";

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-muted border border-border p-6 cursor-default ${colSpan} ${rowSpan}`}
    >
      {/* Gradient accent block */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
      />

      {/* Decorative circle */}
      <div
        className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-300`}
      />

      <div className="relative z-10 flex flex-col h-full gap-4">
        {/* Icon placeholder */}
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.accent} flex items-center justify-center shrink-0`}
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-foreground font-bold text-lg leading-snug mb-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-foreground/50 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-full border border-border text-foreground/60 bg-background/40"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">
            Trabajo destacado
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
            A Visual Symphony
            <br />
            <span className="text-foreground/40">of Engineering</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-[220px] gap-4"
        >
          {projects.map((project) => (
            <BentoCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
