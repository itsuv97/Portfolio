"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar, { type SectionId } from "@/components/Sidebar";
import TabBar from "@/components/TabBar";
import MobileNav from "@/components/MobileNav";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import { profile } from "@/data/resume";

const order: SectionId[] = [
  "about",
  "skills",
  "experience",
  "education",
  "certifications",
  "contact",
];

export default function Home() {
  const [active, setActive] = useState<SectionId>("about");
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActive(visible.target.id as SectionId);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    order.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleNavigate(id: SectionId) {
    isClickScrolling.current = true;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  }

  return (
    <div className="flex">
      <Sidebar active={active} onNavigate={handleNavigate} githubUrl={profile.github} />

      <div className="flex-1 min-w-0 flex flex-col">
        <TabBar active={active} onNavigate={handleNavigate} />

        <main className="flex-1 px-5 sm:px-8 lg:px-12 max-w-4xl w-full pb-16 md:pb-0">
          <Hero />
          <Skills />
          <Experience />
          <Education />
          <Certifications />
          <Contact />

          <footer className="py-10 text-center font-mono text-xs text-editor-text-dim">
            {"// built with Next.js, Tailwind CSS & Framer Motion"}
            <br />© {new Date().getFullYear()} {profile.name}. All rights reserved.
          </footer>
        </main>

        <StatusBar active={active} />
      </div>

      <MobileNav active={active} onNavigate={handleNavigate} />
    </div>
  );
}
