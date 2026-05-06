import React from "react";
import { motion } from "framer-motion";
import { Brain, Clock, Heart } from "lucide-react";
import { useLang } from "../../context/LanguageContext";

const ICONS = [Heart, Brain, Clock];

export const Benefits = () => {
  const { t } = useLang();

  return (
    <section className="relative py-24 md:py-32" data-testid="benefits-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] text-[#E50914] mb-4">
            {t.benefits.kicker}
          </span>
          <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight text-white">
            {t.benefits.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.benefits.items.map((b, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#161616] to-[#0f0f0f] border border-white/5 p-8 lift"
                data-testid={`benefit-card-${i}`}
              >
                <Icon className="w-8 h-8 text-[#E50914] mb-6" strokeWidth={1.8} />
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                  {b.title}
                </h3>
                <p className="mt-3 text-white/60 leading-relaxed text-sm">{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
