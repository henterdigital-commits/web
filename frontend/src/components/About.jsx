import React from "react";
import { motion } from "framer-motion";
import { Heart, MapPin, ShieldCheck, BadgeDollarSign } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const ABOUT_IMG = "https://images.unsplash.com/photo-1583207884889-658f0bcef315?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwyfHxlbCUyMGFyY28lMjBjYWJvJTIwc2FuJTIwbHVjYXN8ZW58MHx8fHwxNzc5MjI1ODc2fDA&ixlib=rb-4.1.0&q=85";

const ICONS = [Heart, MapPin, ShieldCheck, BadgeDollarSign];

export const About = () => {
  const { t } = useLang();

  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-white" data-testid="about-section">
      <div className="container-tt">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-tropical">
              <img src={ABOUT_IMG} alt="Cabo San Lucas" className="w-full h-[420px] sm:h-[520px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 bg-white rounded-3xl p-5 shadow-tropical border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl badge-gradient flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-slate-900">+5,000</div>
                  <div className="text-xs text-slate-500 font-semibold">Cabeños felices a bordo</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.about.eyebrow}</div>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight leading-tight">
              {t.about.title}
            </h2>
            <p className="text-slate-600 text-base lg:text-lg mt-5 leading-relaxed">{t.about.p1}</p>
            <p className="text-slate-600 text-base lg:text-lg mt-4 leading-relaxed">{t.about.p2}</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.bullets.map((b, i) => {
                const Icon = ICONS[i];
                return (
                  <div key={i} className="flex gap-3 p-4 rounded-2xl bg-sky-50/60 border border-sky-100" data-testid={`about-bullet-${i}`}>
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-sky-700" strokeWidth={2.2} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm">{b.title}</h4>
                      <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
