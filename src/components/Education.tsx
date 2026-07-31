"use client";

import { motion } from "framer-motion";
import { GraduationCap, Loader2, CheckCircle2 } from "lucide-react";
import CodePanel from "./CodePanel";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <CodePanel id="education" filename="education.ts" lines={22}>
      <h2 className="font-mono text-2xl sm:text-3xl text-editor-text-bright mb-2">
        Education<span className="text-accent-blue">.ts</span>
      </h2>
      <p className="text-editor-text-dim mb-8 text-sm">
        type Timeline = Array&lt;Degree&gt;
      </p>

      <div className="space-y-4">
        {education.map((ed, idx) => (
          <motion.div
            key={ed.degree}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="flex items-start gap-4 rounded-lg border border-editor-border bg-editor-surface p-4"
          >
            <div className="mt-0.5 shrink-0">
              <GraduationCap size={20} className="text-accent-pink" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-mono text-editor-text-bright text-[15px]">{ed.degree}</h3>
                {ed.status === "in-progress" ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-accent-amber/10 text-accent-amber border border-accent-amber/30">
                    <Loader2 size={11} className="animate-spin" />
                    in progress
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/30">
                    <CheckCircle2 size={11} />
                    completed
                  </span>
                )}
              </div>
              <p className="text-sm text-editor-text-dim mt-1">{ed.school}</p>
            </div>
            <span className="font-mono text-xs text-editor-text-dim shrink-0">{ed.period}</span>
          </motion.div>
        ))}
      </div>
    </CodePanel>
  );
}
