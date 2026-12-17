import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
  QrCode,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FEATURED_PROJECT,
  PROJECTS,
  PUBLIC_DEMOS,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/portfolio";

function getStatusVariant(status: ProjectStatus) {
  if (status === "Live Demo · Open Source" || status === "Completed") {
    return "statusLive" as const;
  }
  return "statusActive" as const;
}

const ArchitectureStrip: React.FC<{ nodes: string[] }> = ({ nodes }) => (
  <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-border bg-muted/60 px-3 py-2 font-mono text-[11px] text-muted-foreground">
    <Layers className="mr-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
    {nodes.map((node, idx) => (
      <React.Fragment key={node}>
        <span className="font-medium text-foreground">{node}</span>
        {idx < nodes.length - 1 && (
          <ArrowRight className="h-3 w-3 shrink-0 text-primary" />
        )}
      </React.Fragment>
    ))}
  </div>
);

const ProjectsSection: React.FC = () => {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [qrModal, setQrModal] = useState<{
    title: string;
    image: string;
    caption?: string;
    githubUrl?: string;
  } | null>(null);

  const filteredProjects =
    category === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  return (
    <section id="projects" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Projects
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Selected Case Studies
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Curated full-stack, backend API, and AI engineering projects focused
            on business outcomes, clean architecture, and automated verification.
          </p>
        </div>

        {/* Flagship Featured Project Card */}
        <Card className="mb-10 overflow-hidden border-l-4 border-l-primary">
          <CardHeader className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">Flagship Case Study</Badge>
                <Badge variant={getStatusVariant(FEATURED_PROJECT.status)}>
                  {FEATURED_PROJECT.status}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <UserCheck className="h-3.5 w-3.5 text-primary" />
                  {FEATURED_PROJECT.role}
                </span>
              </div>
              {FEATURED_PROJECT.isInternal && (
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Enterprise Overview
                </span>
              )}
            </div>

            <div>
              <CardTitle className="text-2xl sm:text-3xl">
                {FEATURED_PROJECT.title}
              </CardTitle>
              <CardDescription className="mt-2 max-w-3xl text-sm sm:text-base">
                {FEATURED_PROJECT.summary}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <ArchitectureStrip nodes={FEATURED_PROJECT.architectureFlow} />

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FEATURED_PROJECT.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-border bg-muted/50 p-3.5"
                >
                  <div className="font-mono text-xl font-bold text-primary sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Concise Business Impact */}
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {FEATURED_PROJECT.impact.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {FEATURED_PROJECT.tags.slice(0, 7).map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProject(FEATURED_PROJECT)}
              >
                View Full Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Tabs
            value={category}
            onValueChange={(value) => setCategory(value as ProjectCategory)}
          >
            <TabsList className="h-auto flex-wrap">
              <TabsTrigger value="all">All ({PROJECTS.length})</TabsTrigger>
              <TabsTrigger value="fullstack">Full-Stack</TabsTrigger>
              <TabsTrigger value="backend">Backend &amp; API</TabsTrigger>
              <TabsTrigger value="ai">AI &amp; Eval</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Clean 2x2 Curated Project Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={getStatusVariant(project.status)}>
                    {project.status}
                  </Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {project.role}
                  </span>
                </div>

                <div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="mt-1.5">
                    {project.summary}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
                <ArchitectureStrip nodes={project.architectureFlow} />

                {/* 2 Headline Impact Metrics */}
                <div className="grid grid-cols-2 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-md border border-border bg-muted/50 px-3 py-2"
                    >
                      <div className="font-mono text-base font-bold text-primary">
                        {metric.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Top 5 Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="px-2 py-0.5 font-mono text-[11px]"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 5 && (
                    <Badge
                      variant="outline"
                      className="px-2 py-0.5 font-mono text-[11px]"
                    >
                      +{project.tags.length - 5}
                    </Badge>
                  )}
                </div>
              </CardContent>

              <CardFooter className="gap-2 border-t border-border pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setSelectedProject(project)}
                >
                  View Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>

                {project.qrImage && (
                  <Button
                    size="sm"
                    onClick={() =>
                      setQrModal({
                        title: project.title,
                        image: project.qrImage!,
                        caption: project.qrCaption,
                        githubUrl: project.githubUrl,
                      })
                    }
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    Try Bot
                  </Button>
                )}

                {project.liveUrl && (
                  <Button asChild size="sm">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live
                    </a>
                  </Button>
                )}

                {project.githubUrl && (
                  <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Public Live Demos & Open Source Proof Strip */}
        <div className="mt-12 rounded-lg border border-border bg-muted/35 p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Public Proof
              </p>
              <h3 className="text-lg font-bold text-foreground">
                Live Deployed Demos &amp; Open-Source Code
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Click to inspect live deployments and public GitHub repositories
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLIC_DEMOS.map((demo) => (
              <Card
                key={demo.id}
                className="flex flex-col justify-between bg-card transition-colors hover:border-primary/40"
              >
                <CardContent className="p-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    {demo.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {demo.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {demo.stack.map((s) => (
                      <Badge
                        key={s}
                        variant="secondary"
                        className="px-1.5 py-0 font-mono text-[10px]"
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-2 border-t border-border p-3">
                  {demo.qrImage ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 flex-1 text-xs"
                      onClick={() =>
                        setQrModal({
                          title: demo.title,
                          image: demo.qrImage!,
                          caption: demo.qrCaption,
                          githubUrl: demo.githubUrl,
                        })
                      }
                    >
                      <QrCode className="h-3 w-3" />
                      Scan QR
                    </Button>
                  ) : (
                    demo.liveUrl && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="h-7 flex-1 text-xs"
                      >
                        <a
                          href={demo.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Demo
                        </a>
                      </Button>
                    )
                  )}
                  <Button asChild size="sm" variant="ghost" className="h-7 flex-1 text-xs">
                    <a
                      href={demo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-3 w-3" />
                      Code
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Note: Company projects are presented at an architectural overview
          level only — no proprietary source code, credentials, or client data
          is disclosed.
        </p>
      </div>

      {/* Case Study Detail Modal (shadcn/ui Dialog) */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <DialogContent>
            <DialogHeader>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Badge variant={getStatusVariant(selectedProject.status)}>
                  {selectedProject.status}
                </Badge>
                <Badge variant="outline" className="font-mono text-xs">
                  {selectedProject.role}
                </Badge>
              </div>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>{selectedProject.subtitle}</DialogDescription>
            </DialogHeader>

            <div className="space-y-5">
              <ArchitectureStrip nodes={selectedProject.architectureFlow} />

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-md border border-border bg-muted/60 p-3"
                  >
                    <div className="font-mono text-lg font-bold text-primary">
                      {metric.value}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Problem Context
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.problem}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Architecture &amp; Implementation
                </h4>
                <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.solution.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantified Impact */}
              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Key Results &amp; Impact
                </h4>
                <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live LINE OA QR Preview inside Case Study */}
              {selectedProject.qrImage && (
                <div className="flex flex-col items-center gap-4 rounded-lg border border-primary/30 bg-muted/40 p-4 sm:flex-row">
                  <div className="shrink-0 rounded-md border border-border bg-white p-2 shadow-sm">
                    <img
                      src={selectedProject.qrImage}
                      alt={`${selectedProject.title} LINE OA QR Code`}
                      className="h-28 w-28 object-contain"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      Try Live on LINE OA
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {selectedProject.qrCaption ||
                        "Scan this QR code with the LINE app to test the live bot."}
                    </p>
                  </div>
                </div>
              )}

              {/* Full Tech Stack */}
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="font-mono text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {(selectedProject.liveUrl || selectedProject.githubUrl) && (
              <DialogFooter className="border-t border-border pt-4">
                {selectedProject.githubUrl && (
                  <Button asChild variant="outline">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      View Source on GitHub
                    </a>
                  </Button>
                )}
                {selectedProject.liveUrl && (
                  <Button asChild>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Live Demo
                    </a>
                  </Button>
                )}
              </DialogFooter>
            )}
          </DialogContent>
        )}
      </Dialog>
      {/* Dedicated LINE OA QR Code Modal */}
      <Dialog
        open={Boolean(qrModal)}
        onOpenChange={(open) => {
          if (!open) setQrModal(null);
        }}
      >
        {qrModal && (
          <DialogContent className="max-w-sm text-center">
            <DialogHeader className="pr-0 text-center">
              <DialogTitle className="text-center">{qrModal.title}</DialogTitle>
              <DialogDescription className="text-center">
                {qrModal.caption ||
                  "Scan with the LINE app to try the live bot."}
              </DialogDescription>
            </DialogHeader>
            <div className="mx-auto my-2 rounded-lg border border-border bg-white p-4 shadow-sm">
              <img
                src={qrModal.image}
                alt={`${qrModal.title} QR Code`}
                className="h-52 w-52 object-contain"
              />
            </div>
            {qrModal.githubUrl && (
              <DialogFooter className="sm:justify-center">
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={qrModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    View Source on GitHub
                  </a>
                </Button>
              </DialogFooter>
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
