import React from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-muted/40 py-8">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PROFILE.name}. Built with React,
          TypeScript, Tailwind CSS &amp; shadcn/ui.
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to top
        </Button>
      </div>
    </footer>
  );
};

export default Footer;
