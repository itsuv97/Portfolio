"use client";

import { motion } from "framer-motion";
import { Award, Languages as LangIcon } from "lucide-react";
import CodePanel from "./CodePanel";
import { certifications, languages } from "@/data/resume";

export default function Certifications() {
  return (
    <CodePanel id="certifications" filename="certs.json" lines={18}>
      <h2 className="font-mono text-2xl sm:text-3xl text-editor-text-bright mb-8">
        Certifications <span className="text-accent-blue">&amp;</span> Languages
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-lg border border-editor-border bg-editor-surface p-5"
        >
          <div className="flex items-center gap-2 mb-4 text-accent-amber font-mono text-sm">
            <Award size={16} />
            Certifications
          </div>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between text-sm">
                <div>
                  <span className="text-editor-text-bright">{c.name}</span>
                  <span className="text-editor-text-dim"> — {c.issuer}</span>
                </div>
                <span className="font-mono text-xs text-editor-text-dim">{c.year}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-lg border border-editor-border bg-editor-surface p-5"
        >
          <div className="flex items-center gap-2 mb-4 text-accent-blue font-mono text-sm">
            <LangIcon size={16} />
            Languages
          </div>
          <ul className="space-y-3">
            {languages.map((l) => (
              <li key={l.name} className="flex items-center justify-between text-sm">
                <span className="text-editor-text-bright">{l.name}</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-editor-surface-2 border border-editor-border text-editor-text-dim">
                  {l.level}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </CodePanel>
  );
}
