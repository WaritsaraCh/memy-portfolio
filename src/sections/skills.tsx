import React from "react";
import {
  Brain,
  CheckSquare,
  Database,
  Layout,
  ScanFace,
  Server,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  testing: CheckSquare,
  ai: Brain,
  cv: ScanFace,
  devops: Wrench,
};

const SkillsSection: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, skillGroups } = getPortfolioContent(lang);

  return (
    <section id="skills" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {ui.skills.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ui.skills.heading}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {ui.skills.description}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = ICON_MAP[group.id] || Layout;
            return (
              <Card
                key={group.id}
                className="transition-colors hover:border-primary/40"
              >
                <CardHeader className="flex-row items-center gap-3 space-y-0 pb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-accent text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base">{group.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="font-mono text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
