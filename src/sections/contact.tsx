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
import { PROFILE } from "@/data/portfolio";

const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container">
        <Card className="overflow-hidden border-primary/25 bg-card">
          <CardContent className="px-6 py-12 text-center sm:px-12 md:py-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s Discuss How I Can Contribute to Your Team
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m actively seeking Junior Full-Stack Developer and Backend
              Engineer roles. Reach out directly via email or LinkedIn — I
              respond promptly.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
              </Button>

              <Button variant="outline" size="lg" onClick={handleCopyEmail}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a
                  href={PROFILE.github}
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
                Save Resume PDF
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{PROFILE.location}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
