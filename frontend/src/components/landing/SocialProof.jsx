import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../../context/LanguageContext";

const AVATARS = [
  "https://images.unsplash.com/photo-1656337789708-cdf37b07112d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMGZhY2UlMjBzbWlsaW5nfGVufDB8fHx8MTc3ODA3ODA5MHww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1725270467420-2981da624bf9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGZhY2UlMjBzbWlsaW5nfGVufDB8fHx8MTc3ODA3ODA5MHww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1653198020531-4a15524333e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMGZhY2UlMjBzbWlsaW5nfGVufDB8fHx8MTc3ODA3ODA5MHww&ixlib=rb-4.1.0&q=85",
];

export const SocialProof = () => {
  const { t } = useLang();

  return (
    <section className="relative py-10 border-y border-white/5" data-testid="social-proof-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Collector ${i + 1}`}
                  loading="lazy"
                  className="w-10 h-10 rounded-full border-2 border-[#0B0B0B] object-cover"
                />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-[#0B0B0B] bg-[#E50914]/20 text-[#E50914] flex items-center justify-center text-xs font-bold">
                +5K
              </div>
            </div>
            <p className="text-sm text-white/70 max-w-xs" data-testid="social-proof-title">
              {t.social.title}
            </p>
          </div>

          <div className="flex items-center gap-8 sm:gap-12">
            <Stat value="100K+" label={t.social.stat1Label} />
            <div className="w-px h-10 bg-white/10" />
            <Stat value="1M+" label={t.social.stat2Label} />
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <Stat value="8.6/10" label={t.social.stat3Label} className="hidden sm:flex" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Stat = ({ value, label, className = "" }) => (
  <div className={`flex flex-col ${className}`}>
    <span className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
      {value}
    </span>
    <span className="text-xs uppercase tracking-widest text-white/50 mt-0.5">{label}</span>
  </div>
);

export default SocialProof;
