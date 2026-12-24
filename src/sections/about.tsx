import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const AboutSection: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, about } = getPortfolioContent(lang);

  return (
    <section id="about" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {ui.about.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ui.about.heading}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted-foreground sm:text-[17px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {about.stats.map((stat) => (
              <Card
                key={stat.label}
                className="transition-colors hover:border-primary/40"
              >
                <CardContent className="p-5">
                  <div className="font-mono text-3xl font-bold tracking-tight text-primary">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
