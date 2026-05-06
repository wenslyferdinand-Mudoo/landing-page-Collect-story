import React from "react";
import { motion } from "framer-motion";
import {
  Library,
  Target,
  BarChart3,
  Sparkles,
  Layers,
  Wand2,
} from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const ICONS = [Library, Target, BarChart3, Sparkles, Layers, Wand2];
const ACCENTS = [
  "from-[#E50914] to-[#8a0610]",
  "from-orange-500 to-[#E50914]",
  "from-green-500 to-emerald-700",
  "from-purple-500 to-indigo-700",
  "from-sky-400 to-blue-700",
  "from-pink-500 to-purple-700",
];

export const Features = () => {
  const { t } = useLang();

  return (
    <section
      id="features"
      className="relative py-24 md:py-32"
      data-testid="features-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-[0.25em] text-[#E50914] mb-4"
          >
            {t.features.kicker}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight text-white"
            data-testid="features-title"
          >
            {t.features.title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {t.features.items.map((item, i) => {
            const Icon = ICONS[i];
            const spans = [
              "md:col-span-8 md:row-span-2 min-h-[360px]", // smart collection big
              "md:col-span-4 md:row-span-2 min-h-[360px]", // progress tracking tall
              "md:col-span-4",
              "md:col-span-4",
              "md:col-span-4",
              "md:col-span-12",
            ];
            const isBig = i === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-3xl bg-[#121212] border border-white/5 p-6 sm:p-8 lift ${spans[i]}`}
                data-testid={`feature-card-${i}`}
              >
                <div
                  className={`absolute -top-32 -right-32 w-72 h-72 rounded-full bg-gradient-to-br ${ACCENTS[i]} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-700`}
                />
                <div className="relative flex flex-col h-full">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ACCENTS[i]} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                  </div>
                  <h3
                    className={`font-heading font-bold text-white ${
                      isBig ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                    } tracking-tight leading-tight`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-white/60 leading-relaxed ${
                      isBig ? "text-base sm:text-lg max-w-md" : "text-sm"
                    }`}
                  >
                    {item.desc}
                  </p>
                  {isBig && (
                    <div className="mt-auto pt-6 flex items-center gap-2 text-xs text-white/40 uppercase tracking-widest">
                      <span className="w-6 h-px bg-[#E50914]" />
                      Films · Séries · Anime · Manga · Comics
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
