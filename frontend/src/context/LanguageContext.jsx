import React, { createContext, useContext, useState, useMemo } from "react";
import { translations } from "../i18n/translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("cs_lang") : null;
    return saved === "en" || saved === "fr" ? saved : "fr";
  });

  const value = useMemo(() => {
    const toggle = () => {
      setLang((prev) => {
        const next = prev === "fr" ? "en" : "fr";
        try {
          localStorage.setItem("cs_lang", next);
        } catch (e) {
          /* ignore */
        }
        return next;
      });
    };
    const setLanguage = (l) => {
      setLang(l);
      try {
        localStorage.setItem("cs_lang", l);
      } catch (e) {
        /* ignore */
      }
    };
    return { lang, t: translations[lang], toggle, setLanguage };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
};
