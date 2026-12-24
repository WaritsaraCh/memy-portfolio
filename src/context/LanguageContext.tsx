import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "th";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const pathname = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang")?.toLowerCase();

  if (pathname === "/th" || pathname.startsWith("/th/") || queryLang === "th") {
    return "th";
  }
  if (pathname === "/en" || pathname.startsWith("/en/") || queryLang === "en") {
    return "en";
  }

  const stored = localStorage.getItem("portfolio-lang");
  if (stored === "th" || stored === "en") {
    return stored;
  }
  return "en";
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("portfolio-lang", next);
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "th" : "en");
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  return useContext(LanguageContext);
}
