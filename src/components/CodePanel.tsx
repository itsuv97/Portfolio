"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function CodePanel({
  id,
  filename,
  lines = 24,
  children,
}: {
  id: string;
  filename: string;
  lines?: number;
  children: ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="scroll-mt-16 py-14 md:py-20 border-b border-editor-border/70"
    >
      <div className="flex items-center gap-2 mb-6 text-xs font-mono text-editor-text-dim">
        <span className="text-accent-blue">//</span>
        <span>{filename}</span>
      </div>
      <div className="flex">
        <div
          aria-hidden
          className="hidden sm:block select-none pr-4 mr-4 border-r border-editor-border/70 text-right font-mono text-[12px] leading-7 text-editor-text-dim/50 shrink-0"
        >
          {Array.from({ length: lines }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </motion.section>
  );
}
