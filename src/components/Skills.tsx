"use client";

import { motion } from "framer-motion";
import CodePanel from "./CodePanel";
import { skills } from "@/data/resume";

const categoryLabel: Record<string, string> = {
  "languages.ts": "Programming Languages",
  "stack.config.js": "Frameworks & Stack",
  "tools.json": "Tools",
  "soft-skills.md": "Soft Skills",
};

export default function Skills() {
  const entries = Object.entries(skills);

  return (
    <CodePanel id="skills" filename="skills.json" lines={30}>
      <h2 className="font-mono text-2xl sm:text-3xl text-editor-text-bright mb-2">
        Skills<span className="text-accent-blue">.json</span>
      </h2>
      <p className="text-editor-text-dim mb-8 text-sm">
        Tools and languages I reach for when shipping production apps.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {entries.map(([key, values], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="rounded-lg border border-editor-border bg-editor-surface p-4"
          >
            <div className="font-mono text-xs text-accent-amber mb-3">
              &quot;{categoryLabel[key] ?? key}&quot;: [
            </div>
            <div className="flex flex-wrap gap-2 pl-3">
              {values.map((v) => (
                <span
                  key={v}
                  className="font-mono text-[12.5px] px-2.5 py-1 rounded-md bg-editor-surface-2 border border-editor-border text-editor-text hover:border-accent-blue hover:text-accent-blue transition-colors"
                >
                  {v}
                </span>
              ))}
            </div>
            <div className="font-mono text-xs text-accent-amber mt-3">],</div>
          </motion.div>
        ))}
      </div>
    </CodePanel>
  );
}
