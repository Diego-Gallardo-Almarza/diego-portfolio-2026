"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import AnimatedButton from "@/components/ui/AnimatedButton";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/diego-andr%C3%A9s-gallardo-almarza-data/",
  },
  {
    label: "GitHub",
    href: "https://github.com/Diego-Gallardo-Almarza",
  },
];

export default function FooterContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer id="contact" className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-28 flex flex-col items-center gap-14">

        {/* CTA block */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-8 text-center"
        >
          <p className="text-xs font-mono tracking-widest text-primary uppercase">
            Contacto
          </p>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground leading-tight max-w-4xl">
            Let&apos;s build something{" "}
            <span className="text-foreground/30">data-driven</span>
          </h2>

          <p className="text-foreground/50 text-base max-w-md leading-relaxed">
            ¿Tienes un proyecto en mente o simplemente quieres hablar sobre
            datos e ingeniería? Mi bandeja de entrada siempre está abierta.
          </p>

          <AnimatedButton
            onClick={() =>
              (window.location.href = "mailto:diego@example.com")
            }
            className="text-sm tracking-widest rounded-full px-8 py-3"
          >
            Contactar
          </AnimatedButton>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
          className="w-full border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <ul className="flex items-center gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/40 hover:text-primary transition-colors duration-200 font-mono tracking-wide"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-xs font-mono text-foreground/30 tracking-wide">
            © 2026 Diego. Ingeniero Civil Industrial.
          </p>
        </motion.div>

      </div>
    </footer>
  );
}
