"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

const projects: Project[] = [
  {
    id: "1",
    title: "Proyecto 1",
    description: "Descripción del proyecto. Qué problema resuelve y qué tecnologías usa.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "2",
    title: "Proyecto 2",
    description: "Descripción del proyecto. Qué problema resuelve y qué tecnologías usa.",
    tags: ["React", "Node.js", "PostgreSQL"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "3",
    title: "Proyecto 3",
    description: "Descripción del proyecto. Qué problema resuelve y qué tecnologías usa.",
    tags: ["TypeScript", "API REST", "Framer Motion"],
    demoUrl: "#",
    repoUrl: "#",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-white mb-12 flex items-center gap-4"
        >
          <span className="text-emerald-400 font-mono text-xl">03.</span> Proyectos
          <span className="flex-1 h-px bg-white/10 ml-4" />
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
