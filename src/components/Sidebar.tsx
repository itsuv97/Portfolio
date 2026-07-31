"use client";

import { useState } from "react";
import {
  FileJson,
  FileCode,
  FileText,
  GraduationCap,
  Award,
  Mail,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
} from "lucide-react";

function GithubMark({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.7 5.39-5.26 5.67.42.36.78 1.08.78 2.18v3.23c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export type SectionId =
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "certifications"
  | "contact";

const files: { id: SectionId; label: string; icon: React.ReactNode }[] = [
  { id: "about", label: "About.tsx", icon: <FileCode size={14} className="text-accent-blue" /> },
  { id: "skills", label: "skills.json", icon: <FileJson size={14} className="text-accent-amber" /> },
  { id: "experience", label: "experience.md", icon: <FileText size={14} className="text-accent-green" /> },
  { id: "education", label: "education.ts", icon: <GraduationCap size={14} className="text-accent-pink" /> },
  { id: "certifications", label: "certs.json", icon: <Award size={14} className="text-accent-amber" /> },
  { id: "contact", label: "contact.js", icon: <Mail size={14} className="text-accent-blue" /> },
];

export default function Sidebar({
  active,
  onNavigate,
  githubUrl,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  githubUrl: string;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col border-r border-editor-border bg-editor-surface h-screen sticky top-0">
      <div className="px-3 py-3 text-[11px] tracking-widest text-editor-text-dim uppercase font-mono">
        Explorer
      </div>
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-editor-text-bright hover:bg-editor-surface-2 w-full text-left"
      >
        {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        {expanded ? <FolderOpen size={14} className="text-accent-blue" /> : <Folder size={14} className="text-accent-blue" />}
        udbhav-mishra
      </button>

      {expanded && (
        <nav className="flex flex-col mt-0.5">
          {files.map((f) => (
            <button
              key={f.id}
              onClick={() => onNavigate(f.id)}
              className={`group flex items-center gap-2 pl-8 pr-3 py-1.5 text-[13px] font-mono text-left border-l-2 transition-colors ${
                active === f.id
                  ? "bg-editor-surface-2 border-accent-blue text-editor-text-bright"
                  : "border-transparent text-editor-text hover:bg-editor-surface-2/60 hover:text-editor-text-bright"
              }`}
            >
              {f.icon}
              <span>{f.label}</span>
            </button>
          ))}
        </nav>
      )}

      <div className="mt-auto p-3 border-t border-editor-border">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono text-editor-text-dim hover:text-accent-blue transition-colors"
        >
          <GithubMark size={14} />
          github.com/Zivcord
        </a>
      </div>
    </aside>
  );
}
