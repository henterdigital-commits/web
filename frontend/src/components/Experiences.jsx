import React from "react";
import { motion } from "framer-motion";
import { Sailboat, Compass, Fish, Users, MapPin, Camera } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const ICONS = [Sailboat, Compass, Fish, Users, MapPin, Camera];

const COLORS = [
  { bg: "from-sky-100 to-cyan-50", ring: "ring-sky-200/60", icon: "text-sky-700" },
  { bg: "from-cyan-100 to-teal-50", ring: "ring-cyan-200/60", icon: "text-cyan-700" },
  { bg: "from-amber-100 to-orange-50", ring: "ring-amber-200/60", icon: "text-orange-700" },
  { bg: "from-orange-100 to-rose-50", ring: "ring-orange-200/60", icon: "text-orange-700" },
  { bg: "from-emerald-100 to-cyan-50", ring: "ring-emerald-200/60", icon: "text-emerald-700" },
  { bg: "from-violet-100 to-sky-50", ring: "ring-violet-200/60", icon: "text-violet-700" },
];

export const Experiences = () => {
  const { t } = useLang();

  return (
    <section id="experiencias" className="py-20 sm:py-28 bg-gradient-to-b from-white via-sky-50/40 to-white" data-testid="experiences-section">
      <div className="container-tt">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.exp.eyebrow}</div>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight">
            {t.exp.title}
          </h2>
          <p className="text-slate-600 text-base lg:text-lg mt-4 leading-relaxed">{t.exp.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {t.exp.items.map((it, i) => {
            const Icon = ICONS[i];
            const c = COLORS[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-7 hover:-translate-y-1 hover:shadow-tropical transition-all duration-500"
                data-testid={`experience-card-${i}`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.bg} ring-1 ${c.ring} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 ${c.icon}`} strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl">{it.title}</h3>
                <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">{it.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
