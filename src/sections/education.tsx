import React from "react";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const EducationSection: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, education } = getPortfolioContent(lang);

  return (
    <section id="education" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {ui.education.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ui.education.heading}
          </h2>
        </div>

        <Card className="transition-colors hover:border-primary/40">
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-accent text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">{education.degree}</CardTitle>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {education.institution}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {education.location}
                    </span>
                  </div>
                </div>
              </div>

              <Badge variant="accent" className="w-fit font-mono text-xs">
                <Calendar className="h-3 w-3" />
                {education.period}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground sm:pl-[52px]">
              {education.focus}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default EducationSection;
