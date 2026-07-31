"use client";

import { GitBranch, Wifi, CheckCircle2 } from "lucide-react";
import type { SectionId } from "./Sidebar";

const labels: Record<SectionId, string> = {
  about: "About.tsx",
  skills: "skills.json",
  experience: "experience.md",
  education: "education.ts",
  certifications: "certs.json",
  contact: "contact.js",
};

export default function StatusBar({ active }: { active: SectionId }) {
  return (
    <div className="sticky bottom-0 z-30 flex items-center justify-between gap-4 border-t border-editor-border bg-editor-surface px-3 py-1.5 text-[11px] font-mono text-editor-text-dim">
      <div className="flex items-center gap-3 overflow-hidden">
        <span className="flex items-center gap-1 shrink-0">
          <GitBranch size={12} />
          main
        </span>
        <span className="hidden sm:flex items-center gap-1 shrink-0 text-accent-green">
          <CheckCircle2 size={12} />
          no problems
        </span>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="hidden sm:inline">{labels[active]}</span>
        <span className="hidden sm:flex items-center gap-1">
          <Wifi size={12} />
          UTF-8
        </span>
        <span>TypeScript</span>
      </div>
    </div>
  );
}
