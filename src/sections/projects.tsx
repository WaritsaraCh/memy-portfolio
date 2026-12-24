import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Lock,
  QrCode,
  Terminal,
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
import { useLanguage } from "@/context/LanguageContext";
import {
  getPortfolioContent,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatusKey,
} from "@/data/portfolio";

function getStatusVariant(statusKey: ProjectStatusKey) {
  if (statusKey === "live" || statusKey === "completed") {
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
  const { lang } = useLanguage();
  const { ui, featuredProject, projects, publicDemos } =
    getPortfolioContent(lang);

  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [copiedStepIdx, setCopiedStepIdx] = useState<number | null>(null);
  const [qrModal, setQrModal] = useState<{
    title: string;
    image: string;
    caption?: string;
    githubUrl?: string;
  } | null>(null);
  const [gifModal, setGifModal] = useState<{
    title: string;
    gif: string;
    liveUrl?: string;
    githubUrl?: string;
  } | null>(null);

  const allProjects: ProjectItem[] = [featuredProject, ...projects];
  const selectedProject = selectedProjectId
    ? allProjects.find((p) => p.id === selectedProjectId) || null
    : null;

  const filteredProjects =
    category === "all"
      ? projects
      : projects.filter((project) => project.category === category);

  const handleCopyStep = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedStepIdx(idx);
      setTimeout(() => setCopiedStepIdx(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="projects" className="border-b border-border py-16 md:py-24">
      <div className="container">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {ui.projects.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ui.projects.heading}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {ui.projects.description}
          </p>
        </div>

        {/* Flagship Featured Project Card */}
        <Card className="mb-10 overflow-hidden border-l-4 border-l-primary">
          <CardHeader className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{ui.projects.flagshipBadge}</Badge>
                <Badge variant={getStatusVariant(featuredProject.statusKey)}>
                  {featuredProject.statusLabel}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <UserCheck className="h-3.5 w-3.5 text-primary" />
                  {featuredProject.role}
                </span>
              </div>
              {featuredProject.isInternal && (
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  {ui.projects.enterpriseOverview}
                </span>
              )}
            </div>

            <div>
              <CardTitle className="text-2xl sm:text-3xl">
                {featuredProject.title}
              </CardTitle>
              <CardDescription className="mt-2 max-w-3xl text-sm sm:text-base">
                {featuredProject.summary}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <ArchitectureStrip nodes={featuredProject.architectureFlow} />

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {featuredProject.metrics.map((metric) => (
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
              {featuredProject.impact.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {featuredProject.tags.slice(0, 7).map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {featuredProject.liveUrl && (
                  <Button asChild size="sm">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {ui.projects.modal.openLiveDemo}
                    </a>
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProjectId(featuredProject.id)}
                >
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  {ui.projects.viewFullCaseStudy}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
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
              <TabsTrigger value="all">
                {ui.projects.tabs.all} ({projects.length})
              </TabsTrigger>
              <TabsTrigger value="fullstack">
                {ui.projects.tabs.fullstack}
              </TabsTrigger>
              <TabsTrigger value="backend">
                {ui.projects.tabs.backend}
              </TabsTrigger>
              <TabsTrigger value="ai">{ui.projects.tabs.ai}</TabsTrigger>
              <TabsTrigger value="cv">{ui.projects.tabs.cv}</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Clean 3-Column Project Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
            >
              <CardHeader className="space-y-2.5 p-5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={getStatusVariant(project.statusKey)}>
                    {project.statusLabel}
                  </Badge>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {project.role}
                  </span>
                </div>

                <div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="mt-1.5 text-xs sm:text-sm">
                    {project.summary}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-3.5 p-5 pt-0">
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

              <CardFooter className="gap-2 border-t border-border p-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setSelectedProjectId(project.id)}
                >
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  {ui.projects.viewCaseStudy}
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
                    {ui.projects.tryBot}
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
                      {ui.projects.live}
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
                {ui.projects.publicProof.eyebrow}
              </p>
              <h3 className="text-lg font-bold text-foreground">
                {ui.projects.publicProof.heading}
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              {ui.projects.publicProof.subtitle}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {publicDemos.map((demo) => (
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
                <CardFooter className="gap-1.5 border-t border-border p-3">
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
                      {ui.projects.scanQr}
                    </Button>
                  ) : demo.previewGif ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 flex-1 text-xs"
                      onClick={() =>
                        setGifModal({
                          title: demo.title,
                          gif: demo.previewGif!,
                          liveUrl: demo.liveUrl,
                          githubUrl: demo.githubUrl,
                        })
                      }
                    >
                      <ExternalLink className="h-3 w-3" />
                      {ui.projects.demo}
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
                          {ui.projects.demo}
                        </a>
                      </Button>
                    )
                  )}
                  <Button
                    asChild
                    size="sm"
                    variant="ghost"
                    className="h-7 flex-1 text-xs"
                  >
                    <a
                      href={demo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-3 w-3" />
                      {ui.projects.code}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          {ui.projects.privacyNote}
        </p>
      </div>

      {/* Case Study & How-to-Run Detail Modal (shadcn/ui Dialog) */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProjectId(null);
            setCopiedStepIdx(null);
          }
        }}
      >
        {selectedProject && (
          <DialogContent>
            <DialogHeader>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Badge variant={getStatusVariant(selectedProject.statusKey)}>
                  {selectedProject.statusLabel}
                </Badge>
                <Badge variant="outline" className="font-mono text-xs">
                  {selectedProject.role}
                </Badge>
              </div>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>{selectedProject.subtitle}</DialogDescription>
            </DialogHeader>

            <div className="space-y-5">
              {selectedProject.previewGif && (
                <div className="overflow-hidden rounded-lg border border-border bg-muted">
                  <img
                    src={selectedProject.previewGif}
                    alt={`${selectedProject.title} demo preview`}
                    className="max-h-72 w-full object-contain bg-zinc-950"
                  />
                </div>
              )}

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
                  {ui.projects.modal.problemHeading}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.problem}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {ui.projects.modal.solutionHeading}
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
                  {ui.projects.modal.impactHeading}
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

              {/* How to Run (Clean Step-by-Step Code Cards) */}
              <div className="space-y-3.5">
                <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  <Terminal className="h-3.5 w-3.5" />
                  {ui.projects.modal.howToRunHeading}
                </h4>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {ui.projects.modal.prerequisitesLabel}:
                  </span>
                  {selectedProject.howToRun.prerequisites.map((req) => (
                    <Badge
                      key={req}
                      variant="secondary"
                      className="text-[11px] font-normal"
                    >
                      {req}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-3">
                  {selectedProject.howToRun.steps.map((step, idx) => (
                    <div key={step.label} className="space-y-1.5">
                      <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{step.label}:</span>
                      </p>
                      <div className="overflow-hidden rounded-lg border border-border bg-muted/40">
                        <div className="flex items-center justify-between border-b border-border bg-muted/70 px-3 py-1.5">
                          <span className="font-mono text-xs text-muted-foreground">
                            {step.shell}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyStep(step.code, idx)}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                            aria-label={`Copy ${step.shell} command`}
                          >
                            {copiedStepIdx === idx ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-primary" />
                                <span className="text-primary">
                                  {ui.projects.modal.copiedCommands}
                                </span>
                              </>
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto bg-card/70 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-foreground">
                          <code>{step.code}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedProject.howToRun.note && (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {selectedProject.howToRun.note}
                  </p>
                )}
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
                      {ui.projects.modal.tryLiveLine}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {selectedProject.qrCaption}
                    </p>
                  </div>
                </div>
              )}

              {/* Full Tech Stack */}
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {ui.projects.modal.techHeading}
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
                      {ui.projects.modal.viewSource}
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
                      {ui.projects.modal.openLiveDemo}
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
                {qrModal.caption}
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
                    {ui.projects.modal.viewSource}
                  </a>
                </Button>
              </DialogFooter>
            )}
          </DialogContent>
        )}
      </Dialog>
      {/* Preview GIF Modal for Public Demos */}
      <Dialog
        open={Boolean(gifModal)}
        onOpenChange={(open) => {
          if (!open) setGifModal(null);
        }}
      >
        {gifModal && (
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{gifModal.title}</DialogTitle>
            </DialogHeader>
            <div className="overflow-hidden rounded-lg border border-border bg-zinc-950">
              <img
                src={gifModal.gif}
                alt={`${gifModal.title} animated preview`}
                className="max-h-[60vh] w-full object-contain"
              />
            </div>
            <DialogFooter className="border-t border-border pt-4">
              {gifModal.githubUrl && (
                <Button asChild variant="outline">
                  <a
                    href={gifModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    {ui.projects.modal.viewSource}
                  </a>
                </Button>
              )}
              {gifModal.liveUrl && (
                <Button asChild>
                  <a
                    href={gifModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {ui.projects.modal.openLiveDemo}
                  </a>
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
