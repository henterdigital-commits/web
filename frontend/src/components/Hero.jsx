import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, MapPin } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { buildWaLink } from "../i18n";

const HERO_IMG = "https://images.pexels.com/photos/17908152/pexels-photo-17908152.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1080&w=1920";

export const Hero = () => {
  const { t, lang } = useLang();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100vh] w-full overflow-hidden" data-testid="hero-section">
      <img
        src={HERO_IMG}
        alt="El Arco Cabo San Lucas"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 container-tt h-full min-h-[100vh] flex flex-col justify-center pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold tracking-widest">
            <MapPin className="w-4 h-4 text-amber-300" />
            {t.hero.tag}
          </div>

          <h1 className="font-display font-extrabold text-white mt-6 text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight">
            {t.hero.title1}
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-300 bg-clip-text text-transparent">
              {t.hero.title2}
            </span>
          </h1>

          <p className="mt-6 text-white/90 text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed font-body">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href={buildWaLink(lang === "es" ? "Hola, quiero reservar un tour con Tamara Tours 🌊" : "Hi! I'd like to book a tour with Tamara Tours 🌊")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold text-base shadow-tropical transition-all hover:-translate-y-0.5"
              data-testid="hero-whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5" />
              {t.hero.ctaWA}
            </a>
            <button
              onClick={() => scrollTo("tours")}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/40 text-white font-bold text-base hover:bg-white/20 transition-all"
              data-testid="hero-tours-btn"
            >
              {t.hero.ctaTours}
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
            {[
              { v: t.hero.stat1, l: t.hero.stat1Label },
              { v: t.hero.stat2, l: t.hero.stat2Label },
              { v: t.hero.stat3, l: t.hero.stat3Label },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="text-white"
                data-testid={`hero-stat-${i}`}
              >
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-amber-300">{s.v}</div>
                <div className="text-xs sm:text-sm text-white/80 mt-1">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/80 text-xs flex flex-col items-center gap-2"
      >
        <span className="tracking-widest">SCROLL</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
};
