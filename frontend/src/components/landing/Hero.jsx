import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play, Star, Film } from "lucide-react";
import { useLang } from "../../context/LanguageContext";
import PhoneMockup from "./PhoneMockup";

const SCREENS = {
  home: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/zys17b5w_Screenshot_20260427-131147_Collect%20Story.jpg",
  progression:
    "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/a3dt6mdb_file_00000000517071fd97aa2483f60aca9e.png",
  stats:
    "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/1ym0sjdp_file_0000000069bc71fdb6871b73f0b8bc6c.png",
};

export const Hero = () => {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32"
      data-testid="hero-section"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 radial-red pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[#E50914]/10 blur-[140px] pointer-events-none" />

      {/* Giant brand icon watermark */}
      <motion.img
        src="https://customer-assets.emergentagent.com/job_media-collection-hub/artifacts/sp6fq58o_collect_story_icon.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
        animate={{ opacity: 0.06, scale: 1, rotate: -8 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="hidden md:block absolute -left-20 top-1/2 -translate-y-1/2 w-[520px] h-[520px] blur-[2px] pointer-events-none select-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl mb-6"
              data-testid="hero-badge"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-white/80">
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading font-black text-white text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] leading-[0.95] tracking-tighter"
              data-testid="hero-title"
            >
              <span className="block">{t.hero.title1}</span>
              <span className="block">{t.hero.title2}</span>
              <span className="block text-gradient-red">{t.hero.title3}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-7 max-w-xl text-base sm:text-lg text-white/70 leading-relaxed"
              data-testid="hero-subtitle"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="https://apps.apple.com/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#E50914] hover:bg-[#F40612] text-white font-semibold transition-all hover:scale-[1.03] glow-red"
                data-testid="hero-download-btn"
              >
                <Play className="w-4 h-4 fill-current" />
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </a>
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-xl hover:bg-white/[0.08] hover:border-white/25 text-white font-semibold transition-all"
                data-testid="hero-beta-btn"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Mini trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex items-center gap-5 text-xs text-white/50"
            >
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              </div>
              <span>4.9 / 5</span>
              <span className="w-px h-4 bg-white/10" />
              <span>iOS • Android</span>
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-5 relative h-[560px] sm:h-[640px] hidden lg:block">
            {/* Floating back phone 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -8 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute top-6 left-0 float-card"
              style={{ "--tilt": "-8deg" }}
            >
              <PhoneMockup
                src={SCREENS.stats}
                alt="Stats dashboard"
                className="scale-90 opacity-95"
              />
            </motion.div>

            {/* Front phone */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 4 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="absolute top-0 right-0 float-card"
              style={{ "--tilt": "4deg", animationDelay: "1.2s" }}
            >
              <PhoneMockup src={SCREENS.home} alt="Home screen" />
            </motion.div>

            {/* Floating UI chip 1 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute bottom-20 -left-6 glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl float-card"
              style={{ "--tilt": "-4deg", animationDelay: "2s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#E50914]/20 flex items-center justify-center">
                <Film className="w-5 h-5 text-[#E50914]" />
              </div>
              <div>
                <div className="text-xs text-white/50">Films vus</div>
                <div className="font-heading font-bold text-xl">1 248</div>
              </div>
            </motion.div>

            {/* Floating UI chip 2 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="absolute bottom-4 right-4 glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl float-card"
              style={{ "--tilt": "6deg", animationDelay: "0.5s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
              <div>
                <div className="text-xs text-white/50">XP gagné</div>
                <div className="font-heading font-bold text-xl">3 500</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
