"use client";

import { motion } from "framer-motion";
import { GitBranch, GitCommitHorizontal } from "lucide-react";
import CodePanel from "./CodePanel";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <CodePanel id="experience" filename="experience.md" lines={26}>
      <h2 className="font-mono text-2xl sm:text-3xl text-editor-text-bright mb-2">
        Experience<span className="text-accent-blue">.md</span>
      </h2>
      <p className="text-editor-text-dim mb-8 text-sm flex items-center gap-1.5">
        <GitBranch size={14} className="text-accent-green" />
        git log --stat
      </p>

      <div className="space-y-10">
        {experience.map((job, idx) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 border-l border-editor-border"
          >
            <span className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-editor-bg border-2 border-accent-green">
              <GitCommitHorizontal size={10} className="text-accent-green" />
            </span>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-mono text-lg text-editor-text-bright">{job.role}</h3>
              <span className="text-accent-blue font-mono text-sm">@ {job.company}</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs font-mono text-editor-text-dim">
              <span className="px-1.5 py-0.5 rounded bg-editor-surface-2 border border-editor-border">
                {job.branch}
              </span>
              <span>{job.period}</span>
            </div>

            <ul className="mt-4 space-y-2">
              {job.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-editor-text">
                  <span className="text-accent-green font-mono mt-0.5">+</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </CodePanel>
  );
}
