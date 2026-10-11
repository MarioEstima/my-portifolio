"use client";

import About from "../components/layout/About";
import WorkPreview from "../components/layout/WorkPreview";
import Hero from "../components/layout/Hero";
import SkillsSection from "../components/layout/SkillsSection";
import PageLayout from "../components/pages/PageLayout";
import { ContactContent } from "./contact/ContactContent";
import { useTheme } from "@/src/components/theme/ThemeProvider";

export default function HomeContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <PageLayout nextRoute="#home">
      <main className="relative">
        <Hero />

        <div
          className={`relative z-10 transition-colors duration-300 ${
            isDark ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <About />

          <WorkPreview />

          <SkillsSection />

          <ContactContent />
        </div>
      </main>
    </PageLayout>
  );
}
