"use client";

import { motion } from "framer-motion";
import { Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="about"
      className="scroll-mt-16 min-h-[92vh] flex flex-col justify-center py-16 md:py-24"
    >
      <div className="font-mono text-xs sm:text-sm text-editor-text-dim mb-6 flex items-center gap-2">
        <span className="text-accent-green">✓</span>
        <span>About.tsx compiled successfully</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-mono text-[15px] sm:text-base leading-8"
      >
        <p>
          <span className="text-accent-pink">import</span>{" "}
          <span className="text-accent-blue">{"{ Developer }"}</span>{" "}
          <span className="text-accent-pink">from</span>{" "}
          <span className="text-accent-green">&quot;@/Gurgaon</span>;
        </p>
        <p className="mt-1">
          <span className="text-accent-pink">export const</span>{" "}
          <span className="text-accent-blue">cammander</span> = <span className="text-editor-text-dim">new</span>{" "}
          <span className="text-accent-blue">Developer</span>({"{"}
        </p>

        <div className="pl-6 mt-1">
          <p>
            name: <span className="text-accent-green">&quot;{profile.name}&quot;</span>,
          </p>
          <p>
            role: <span className="text-accent-green">&quot;{profile.title}&quot;</span>,
          </p>
          <p>
            location: <span className="text-accent-green">&quot;{profile.location}&quot;</span>,
          </p>
        </div>
        <p>{"});"}</p>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="mt-10 font-mono text-[clamp(2.2rem,7vw,4.5rem)] leading-[1.05] font-semibold text-editor-text-bright"
      >
        Udbhav Mishra
        <span className="text-accent-blue blink-caret">_</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-4 max-w-2xl text-editor-text text-base sm:text-lg"
      >
        {profile.summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <a
          href="/Udbhav_Mishra_Resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-md bg-accent-blue text-editor-bg px-5 py-2.5 text-sm font-mono font-medium hover:brightness-110 transition"
        >
          <Download size={16} />
          Download Resume
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-md border border-editor-border px-5 py-2.5 text-sm font-mono text-editor-text-bright hover:border-accent-blue hover:text-accent-blue transition"
        >
          <Mail size={16} />
          Get in touch
        </a>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-editor-text-dim">
          <MapPin size={13} />
          {profile.location}
        </span>
      </motion.div>
    </section>
  );
}
