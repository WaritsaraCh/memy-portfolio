import React, { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import WebBot from "@/components/WebBot";
import SnowOverlay, {
  loadSnowConfig,
  saveSnowConfig,
  SnowControlButton,
} from "@/components/SnowOverlay";
import { LanguageProvider } from "@/context/LanguageContext";
import AboutSection from "@/sections/about";
import ProjectsSection from "@/sections/projects";
import ExperienceSection from "@/sections/experience";
import SkillsSection from "@/sections/skills";
import EducationSection from "@/sections/education";
import ContactSection from "@/sections/contact";

export function App() {
  const [snowConfig, setSnowConfig] = useState(() => loadSnowConfig());

  const handleSnowConfigChange = (next) => {
    setSnowConfig(next);
    saveSnowConfig(next);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header
          snowControl={
            <SnowControlButton
              config={snowConfig}
              onChange={handleSnowConfigChange}
            />
          }
        />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
        <SnowOverlay config={snowConfig} />
        <WebBot />
      </div>
    </LanguageProvider>
  );
}
