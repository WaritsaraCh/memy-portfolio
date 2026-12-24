import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";
import profilePhoto from "@/assets/profile2.jpg";

const HeroSection: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, profile } = getPortfolioContent(lang);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border py-16 md:py-24"
    >
      {/* Subtle emerald ambient glow on neutral gray canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Executive Summary & Recruiter CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <Badge
              variant="statusLive"
              className="rounded-full px-3.5 py-1 text-xs"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {profile.availability}
            </Badge>

            <div className="space-y-3">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
                {profile.role}
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                {ui.hero.greeting}{" "}
                <span className="text-primary">{profile.brand}</span>{" "}
                {profile.lastName}
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.tagline}
            </p>

            {/* Primary Recruiter Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <a href="#projects">
                  {ui.hero.viewCaseStudies}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handlePrintResume}
                className="print:hidden"
              >
                <FileText className="h-4 w-4" />
                {ui.hero.saveResume}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleCopyEmail}
                className="print:hidden"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    {ui.hero.emailCopied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {ui.hero.copyEmail}
                  </>
                )}
              </Button>
            </div>

            {/* Secondary Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-muted-foreground">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" />
                github.com/WaritsaraCh
              </a>
              <span className="text-border">·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>

            {/* Recruiter Quick Facts */}
            <div className="grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Formal Portrait Card + Core Stack */}
          <div className="lg:col-span-5">
            <Card className="mx-auto max-w-sm overflow-hidden border-border shadow-md">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-muted">
                <img
                  src={profilePhoto}
                  alt="Waritsara Chaiyamong — Junior Full-Stack Developer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-md border border-border/80 bg-background/90 px-3 py-2 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      {profile.name}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin className="h-3 w-3 text-primary" />
                      {ui.hero.portraitSubtitle}
                    </p>
                  </div>
                  <Badge variant="accent" className="font-mono text-[10px]">
                    Full-Stack
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {ui.hero.coreStackLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.coreStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
