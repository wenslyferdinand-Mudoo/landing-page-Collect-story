import React from "react";
import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const renderCell = (value) => {
  if (value === true)
    return (
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E50914]/15 border border-[#E50914]/40">
        <Check className="w-4 h-4 text-[#E50914]" strokeWidth={3} />
      </div>
    );
  if (value === "partial")
    return (
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/30">
        <Minus className="w-4 h-4 text-yellow-400" strokeWidth={3} />
      </div>
    );
  if (value === "partiel")
    return (
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/30">
        <Minus className="w-4 h-4 text-yellow-400" strokeWidth={3} />
      </div>
    );
  return (
    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10">
      <X className="w-4 h-4 text-white/40" strokeWidth={3} />
    </div>
  );
};

export const Comparison = () => {
  const { t } = useLang();

  return (
    <section
      id="compare"
      className="relative py-24 md:py-32"
      data-testid="compare-section"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] text-[#E50914] mb-4">
            {t.compare.kicker}
          </span>
          <h2
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight text-white"
            data-testid="compare-title"
          >
            {t.compare.title}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/5 overflow-hidden bg-[#121212]"
        >
          {/* Header row */}
          <div className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-white/5">
            <div className="px-5 sm:px-8 py-5 text-xs uppercase tracking-widest text-white/40">
              {t.compare.headers[0]}
            </div>
            <div className="px-5 sm:px-8 py-5 text-center font-heading font-bold text-white bg-[#E50914]/10 border-x border-[#E50914]/30">
              {t.compare.headers[1]}
            </div>
            <div className="px-5 sm:px-8 py-5 text-center text-sm text-white/50">
              {t.compare.headers[2]}
            </div>
          </div>

          {t.compare.rows.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors"
              data-testid={`compare-row-${i}`}
            >
              <div className="px-5 sm:px-8 py-5 text-sm sm:text-base text-white/90">
                {row[0]}
              </div>
              <div className="px-5 sm:px-8 py-5 flex items-center justify-center bg-[#E50914]/[0.04] border-x border-[#E50914]/20">
                {renderCell(row[1])}
              </div>
              <div className="px-5 sm:px-8 py-5 flex items-center justify-center">
                {renderCell(row[2])}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;
