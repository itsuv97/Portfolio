"use client";

import { X } from "lucide-react";
import type { SectionId } from "./Sidebar";

const labels: Record<SectionId, string> = {
  about: "About.tsx",
  skills: "skills.json",
  experience: "experience.md",
  education: "education.ts",
  certifications: "certs.json",
  contact: "contact.js",
};

const order: SectionId[] = [
  "about",
  "skills",
  "experience",
  "education",
  "certifications",
  "contact",
];

export default function TabBar({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <div className="sticky top-0 z-30 flex overflow-x-auto bg-editor-surface border-b border-editor-border">
      {order.map((id) => (
        <button
          key={id}
          onClick={() => onNavigate(id)}
          className={`group flex items-center gap-2 px-4 py-2.5 text-[13px] font-mono whitespace-nowrap border-r border-editor-border transition-colors ${
            active === id
              ? "bg-editor-bg text-editor-text-bright border-b-2 border-b-accent-blue"
              : "text-editor-text-dim hover:text-editor-text bg-editor-surface"
          }`}
        >
          {labels[id]}
          <X
            size={12}
            className={`opacity-0 group-hover:opacity-40 ${active === id ? "opacity-40" : ""}`}
          />
        </button>
      ))}
    </div>
  );
}
