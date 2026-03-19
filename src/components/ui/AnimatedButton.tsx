"use client";

import { motion } from "framer-motion";

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function AnimatedButton({
  children,
  onClick,
  className = "",
  type = "button",
}: AnimatedButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 15px #7C3AED",
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`bg-primary text-foreground px-6 py-3 rounded-lg font-medium cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}
