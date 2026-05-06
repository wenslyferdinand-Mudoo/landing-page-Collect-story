import React from "react";
import { Film, Instagram, Twitter, Youtube } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

export const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-20 pb-8 border-t border-white/5 overflow-hidden"
      data-testid="footer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-12 justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E50914] to-[#8a0610] flex items-center justify-center">
                <Film className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-black text-lg">Collect Story</span>
            </div>
            <p className="mt-4 text-sm text-white/50 leading-relaxed">{t.footer.tagline}</p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon href="https://instagram.com" label="Instagram">
                <Instagram className="w-4 h-4" />
              </SocialIcon>
              <SocialIcon href="https://twitter.com" label="Twitter">
                <Twitter className="w-4 h-4" />
              </SocialIcon>
              <SocialIcon href="https://youtube.com" label="YouTube">
                <Youtube className="w-4 h-4" />
              </SocialIcon>
            </div>
          </div>

          <nav className="flex gap-10 sm:gap-16">
            <FooterCol title="Product">
              <FooterLink href="#features">{t.nav.features}</FooterLink>
              <FooterLink href="#preview">{t.nav.preview}</FooterLink>
              <FooterLink href="#how">{t.nav.how}</FooterLink>
              <FooterLink href="#compare">{t.nav.compare}</FooterLink>
            </FooterCol>
            <FooterCol title="Legal">
              <FooterLink href="#privacy">{t.footer.privacy}</FooterLink>
              <FooterLink href="#terms">{t.footer.terms}</FooterLink>
              <FooterLink href="mailto:hello@collectstory.app">{t.footer.contact}</FooterLink>
            </FooterCol>
          </nav>
        </div>

        {/* Big brand */}
        <div
          className="mt-16 -mb-10 text-center font-heading font-black text-white/[0.04] tracking-tighter leading-none select-none pointer-events-none"
          style={{ fontSize: "clamp(4rem, 18vw, 18rem)" }}
        >
          COLLECT STORY
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/40">
          <div>© {year} Collect Story. {t.footer.copyright}</div>
          <div>Made with ♥ for collectors.</div>
        </div>
      </div>
    </footer>
  );
};

const FooterCol = ({ title, children }) => (
  <div className="flex flex-col gap-3">
    <div className="text-xs uppercase tracking-[0.25em] text-white/40 mb-1">{title}</div>
    {children}
  </div>
);

const FooterLink = ({ href, children }) => (
  <a href={href} className="text-sm text-white/70 hover:text-white transition-colors">
    {children}
  </a>
);

const SocialIcon = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
    data-testid={`footer-social-${label.toLowerCase()}`}
  >
    {children}
  </a>
);

export default Footer;
