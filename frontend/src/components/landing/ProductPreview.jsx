import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../../context/LanguageContext";
import PhoneMockup from "./PhoneMockup";

const SCREENS = [
  {
    key: "home",
    src: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/zys17b5w_Screenshot_20260427-131147_Collect%20Story.jpg",
    label: "Accueil",
  },
  {
    key: "progression",
    src: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/a3dt6mdb_file_00000000517071fd97aa2483f60aca9e.png",
    label: "Progression",
  },
  {
    key: "stats",
    src: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/1ym0sjdp_file_0000000069bc71fdb6871b73f0b8bc6c.png",
    label: "Statistiques",
  },
  {
    key: "badges",
    src: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/qqbrcwe1_file_000000002ec0720cbc2afee27400da3b.png",
    label: "Badges",
  },
  {
    key: "activity",
    src: "https://customer-assets.emergentagent.com/job_f7a86be2-d5d1-4ffd-a693-f6dff6259731/artifacts/br642bew_file_00000000f8a8722faeeb159f80570776.png",
    label: "Activité",
  },
];

export const ProductPreview = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section
      ref={ref}
      id="preview"
      className="relative py-24 md:py-36 overflow-hidden"
      data-testid="preview-section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[#E50914]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-16 text-left">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] text-[#E50914] mb-4">
            {t.preview.kicker}
          </span>
          <h2
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight text-white"
            data-testid="preview-title"
          >
            {t.preview.title}
          </h2>
          <p className="mt-5 text-lg text-white/60 max-w-xl">{t.preview.subtitle}</p>
        </div>

        {/* Hero 3-phone layout */}
        <div className="relative hidden md:flex items-end justify-center gap-4 h-[620px]">
          <motion.div style={{ y: y2 }} className="z-10">
            <PhoneMockup
              src={SCREENS[1].src}
              alt={SCREENS[1].label}
              className="scale-90 opacity-90"
            />
          </motion.div>
          <motion.div style={{ y: y1 }} className="z-20">
            <PhoneMockup src={SCREENS[0].src} alt={SCREENS[0].label} />
          </motion.div>
          <motion.div style={{ y: y2 }} className="z-10">
            <PhoneMockup
              src={SCREENS[2].src}
              alt={SCREENS[2].label}
              className="scale-90 opacity-90"
            />
          </motion.div>
        </div>

        {/* Horizontal scroll gallery for all screens */}
        <div className="mt-16 md:mt-24">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs uppercase tracking-[0.25em] text-white/40">
              Scroll →
            </span>
            <span className="text-xs text-white/40">{SCREENS.length} écrans</span>
          </div>
          <div
            className="flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory -mx-4 px-4"
            data-testid="preview-gallery"
          >
            {SCREENS.map((s) => (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-shrink-0 snap-center"
              >
                <PhoneMockup src={s.src} alt={s.label} />
                <div className="mt-4 text-center text-xs uppercase tracking-[0.25em] text-white/50">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;
