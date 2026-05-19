import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const AVATARS = [
  "https://api.dicebear.com/7.x/notionists/svg?seed=Maria&backgroundColor=fef3c7",
  "https://api.dicebear.com/7.x/notionists/svg?seed=James&backgroundColor=cffafe",
  "https://api.dicebear.com/7.x/notionists/svg?seed=Sofia&backgroundColor=fed7aa",
];

export const Testimonials = () => {
  const { t } = useLang();

  return (
    <section id="testimonios" className="py-20 sm:py-28 bg-white" data-testid="testimonials-section">
      <div className="container-tt">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.testimonials.eyebrow}</div>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight">
            {t.testimonials.title}
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {t.testimonials.items.map((rev, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative bg-gradient-to-br from-white to-sky-50/30 border border-slate-200/60 rounded-3xl p-7 sm:p-8 hover:shadow-tropical hover:-translate-y-1 transition-all duration-500"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-sky-100" fill="currentColor" />
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-amber-400" fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-slate-700 text-base leading-relaxed font-body">"{rev.text}"</p>
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3">
                <img src={AVATARS[i]} alt={rev.name} className="w-12 h-12 rounded-full bg-sky-100 ring-2 ring-white" />
                <div>
                  <div className="font-display font-bold text-slate-900 text-sm">{rev.name}</div>
                  <div className="text-slate-500 text-xs">{rev.location}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
