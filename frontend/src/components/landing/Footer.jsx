import React from "react";
import { Instagram, Twitter, Youtube } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_media-collection-hub/artifacts/sp6fq58o_collect_story_icon.png";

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
              <img
                src={LOGO_URL}
                alt="Collect Story"
                className="w-9 h-9 rounded-[10px]"
              />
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

        {/* Big brand watermark */}
        <div className="mt-16 -mb-10 flex justify-center pointer-events-none select-none">
          <div
            className="overflow-hidden opacity-[0.08]"
            style={{
              width: "clamp(20rem, 60vw, 56rem)",
              aspectRatio: "1 / 1",
              borderRadius: "22%",
            }}
          >
            <img
              src={LOGO_URL}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover"
              style={{ transform: "scale(2.45)" }}
            />
          </div>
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
