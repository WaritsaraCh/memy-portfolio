import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const ExperienceSection: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, experiences } = getPortfolioContent(lang);

  return (
    <section id="experience" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {ui.experience.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ui.experience.heading}
          </h2>
        </div>

        <div className="relative ml-2 border-l-2 border-border pl-6 sm:pl-8">
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary sm:-left-[41px]"
                />

                <Card className="transition-colors hover:border-primary/40">
                  <CardHeader className="pb-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <CardTitle className="text-xl">{exp.role}</CardTitle>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                            <Briefcase className="h-3.5 w-3.5 text-primary" />
                            {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <Badge
                        variant="accent"
                        className="w-fit font-mono text-xs"
                      >
                        <Calendar className="h-3 w-3" />
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-mono text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
