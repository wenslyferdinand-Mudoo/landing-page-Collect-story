import React from "react";
import { motion } from "framer-motion";
import { Plus, Activity, LineChart } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const ICONS = [Plus, Activity, LineChart];

export const HowItWorks = () => {
  const { t } = useLang();

  return (
    <section
      id="how"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="how-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] text-[#E50914] mb-4">
            {t.how.kicker}
          </span>
          <h2
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight text-white"
            data-testid="how-title"
          >
            {t.how.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.how.steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative overflow-hidden rounded-3xl bg-[#121212] border border-white/5 p-8 lift"
                data-testid={`how-step-${i}`}
              >
                <div className="absolute top-2 right-4 font-heading font-black text-[140px] leading-none text-white/[0.04] select-none pointer-events-none">
                  0{i + 1}
                </div>
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-[#E50914]/10 border border-[#E50914]/30 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#E50914]" strokeWidth={2.2} />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
