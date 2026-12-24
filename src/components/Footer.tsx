import React from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/portfolio";

const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const { ui, profile } = getPortfolioContent(lang);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-muted/40 py-8">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. {ui.footer.builtWith}
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          {ui.footer.backToTop}
        </Button>
      </div>
    </footer>
  );
};

export default Footer;
