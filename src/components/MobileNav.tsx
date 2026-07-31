"use client";

import {
  FileCode,
  FileJson,
  FileText,
  GraduationCap,
  Award,
  Mail,
} from "lucide-react";
import type { SectionId } from "./Sidebar";

const items: { id: SectionId; icon: React.ReactNode; label: string }[] = [
  { id: "about", icon: <FileCode size={18} />, label: "About" },
  { id: "skills", icon: <FileJson size={18} />, label: "Skills" },
  { id: "experience", icon: <FileText size={18} />, label: "Work" },
  { id: "education", icon: <GraduationCap size={18} />, label: "Edu" },
  { id: "certifications", icon: <Award size={18} />, label: "Certs" },
  { id: "contact", icon: <Mail size={18} />, label: "Contact" },
];

export default function MobileNav({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-between border-t border-editor-border bg-editor-surface px-1 py-1.5">
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => onNavigate(it.id)}
          className={`flex flex-1 flex-col items-center gap-0.5 py-1.5 rounded-md text-[10px] font-mono transition-colors ${
            active === it.id ? "text-accent-blue" : "text-editor-text-dim"
          }`}
        >
          {it.icon}
          {it.label}
        </button>
      ))}
    </nav>
  );
}
