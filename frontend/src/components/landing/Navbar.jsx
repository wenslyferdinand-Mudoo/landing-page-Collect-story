import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const APP_STORE_URL = "https://apps.apple.com/";
const PLAY_STORE_URL = "https://play.google.com/store";
const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_media-collection-hub/artifacts/sp6fq58o_collect_story_icon.png";

export const Navbar = () => {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#features", label: t.nav.features },
    { href: "#preview", label: t.nav.preview },
    { href: "#how", label: t.nav.how },
    { href: "#compare", label: t.nav.compare },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
      data-testid="main-navbar"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
          scrolled || open ? "glass-strong rounded-2xl" : ""
        } transition-all duration-500`}
      >
        <div className="flex items-center justify-between py-3">
          <a
            href="#top"
            className="flex items-center gap-2 group"
            data-testid="navbar-logo"
          >
            <img
              src={LOGO_URL}
              alt="Collect Story"
              className="w-9 h-9 rounded-[10px] glow-red"
            />
            <span className="font-heading font-black text-lg tracking-tight">
              Collect Story
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/70 hover:text-white transition-colors"
                data-testid={`nav-link-${l.href.replace("#", "")}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-full border border-white/10 hover:border-white/30 transition-colors"
              data-testid="language-toggle"
              aria-label="Toggle language"
            >
              <span className={lang === "fr" ? "text-white" : "text-white/40"}>FR</span>
              <span className="text-white/20">/</span>
              <span className={lang === "en" ? "text-white" : "text-white/40"}>EN</span>
            </button>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-[#E50914] hover:bg-[#F40612] text-white text-sm font-semibold transition-all hover:scale-[1.03]"
              data-testid="nav-download-btn"
            >
              {t.nav.download}
            </a>
            <button
              className="md:hidden p-2 rounded-lg border border-white/10"
              onClick={() => setOpen((v) => !v)}
              data-testid="nav-mobile-toggle"
              aria-label="Open menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 pt-2 border-t border-white/5 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-white/80 py-2"
                data-testid={`mobile-nav-link-${l.href.replace("#", "")}`}
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={toggle}
                className="px-3 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-full border border-white/10"
                data-testid="mobile-language-toggle"
              >
                {lang.toUpperCase()}
              </button>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center px-4 py-2 rounded-full bg-[#E50914] text-white text-sm font-semibold"
                data-testid="mobile-download-btn"
              >
                {t.nav.download}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
