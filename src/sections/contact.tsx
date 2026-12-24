import React, { useState } from "react";
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const ContactSection: React.FC = () => {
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

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container">
        <Card className="overflow-hidden border-primary/25 bg-card">
          <CardContent className="px-6 py-12 text-center sm:px-12 md:py-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {ui.contact.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {ui.contact.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ui.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </Button>

              <Button variant="outline" size="lg" onClick={handleCopyEmail}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    {ui.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {ui.contact.copyEmail}
                  </>
                )}
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={() => window.print()}
                className="print:hidden"
              >
                <FileText className="h-4 w-4" />
                {ui.contact.saveResumePdf}
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{profile.location}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
