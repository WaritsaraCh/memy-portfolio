import React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import WebBot from "@/components/WebBot";
import SnowOverlay from "@/components/SnowOverlay";
import AboutSection from "@/sections/about";
import ProjectsSection from "@/sections/projects";
import ExperienceSection from "@/sections/experience";
import SkillsSection from "@/sections/skills";
import EducationSection from "@/sections/education";
import ContactSection from "@/sections/contact";

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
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
      <SnowOverlay />
      <WebBot />
    </div>
  );
}
