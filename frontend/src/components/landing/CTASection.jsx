import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useLang } from "../../context/LanguageContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const CTASection = () => {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean)) {
      toast.error(t.cta.form.error);
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/beta/signup`, {
        email: clean,
        source: "landing_cta",
        locale: lang,
      });
      setSent(true);
      toast.success(t.cta.form.success);
    } catch (err) {
      toast.error(t.cta.form.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="cta"
      className="relative py-28 md:py-36 overflow-hidden"
      data-testid="cta-section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 radial-red opacity-80" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tighter leading-[1.05] text-white"
          data-testid="cta-title"
        >
          {t.cta.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 text-lg text-white/70 max-w-xl mx-auto"
        >
          {t.cta.subtitle}
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 mx-auto max-w-xl"
          data-testid="beta-signup-form"
        >
          <div className="flex flex-col sm:flex-row items-stretch gap-3 p-2 glass rounded-full">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.cta.form.placeholder}
              className="flex-1 bg-transparent px-5 py-3 text-white placeholder:text-white/40 focus:outline-none"
              data-testid="beta-email-input"
              disabled={loading || sent}
            />
            <button
              type="submit"
              disabled={loading || sent}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E50914] hover:bg-[#F40612] text-white font-semibold transition-all hover:scale-[1.03] disabled:opacity-60"
              data-testid="beta-submit-btn"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : sent ? (
                <Check className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
              {sent ? "✓" : t.cta.form.submit}
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://apps.apple.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-xl transition-all"
            data-testid="cta-appstore-btn"
          >
            <AppleLogo />
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-white/50">
                Download on
              </div>
              <div className="font-heading font-bold text-white">App Store</div>
            </div>
          </a>
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-xl transition-all"
            data-testid="cta-playstore-btn"
          >
            <PlayLogo />
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-white/50">
                Get it on
              </div>
              <div className="font-heading font-bold text-white">Google Play</div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const AppleLogo = () => (
  <svg className="w-6 h-6 text-white" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const PlayLogo = () => (
  <svg className="w-6 h-6" viewBox="0 0 512 512" aria-hidden="true">
    <path
      fill="#E50914"
      d="M325.3 234.3L104.5 13.5C95 6.4 82.9 4.4 71.9 8.2l234.3 234.3 19.1-8.2z"
    />
    <path
      fill="#fff"
      d="M32 64.6v382.8l213.4-213.4L32 64.6z"
    />
    <path
      fill="#E50914"
      opacity="0.8"
      d="M104.5 498.5l220.8-220.8-19.1-8.2L71.9 503.8c11 3.8 23.1 1.8 32.6-5.3z"
    />
    <path
      fill="#E50914"
      opacity="0.6"
      d="M480 234.3l-74.3-42.9-45.6 45.6 45.6 45.6 74.3-42.9c21.3-12.3 21.3-33.1 0-45.4z"
    />
  </svg>
);

export default CTASection;
