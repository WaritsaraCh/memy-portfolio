import React from "react";
import {
  Brain,
  CheckSquare,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  testing: CheckSquare,
  ai: Brain,
  devops: Wrench,
};

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technical Skills
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Core full-stack, API, database, testing, and applied AI technologies
            used in production and open-source projects.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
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
