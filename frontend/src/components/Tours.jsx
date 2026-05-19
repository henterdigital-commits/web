import React from "react";
import { motion } from "framer-motion";
import { Clock, Check, MessageCircle } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { buildWaLink } from "../i18n";

const IMAGES = {
  arco: "https://images.unsplash.com/photo-1674976007523-76f516cdb65e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwxfHxlbCUyMGFyY28lMjBjYWJvJTIwc2FuJTIwbHVjYXN8ZW58MHx8fHwxNzc5MjI1ODc2fDA&ixlib=rb-4.1.0&q=85",
  sunset: "https://images.unsplash.com/photo-1604064412467-af16406b5ba5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwyfHxib2F0JTIwdG91ciUyMHN1bnNldCUyMG9jZWFufGVufDB8fHx8MTc3OTIyNTg3Nnww&ixlib=rb-4.1.0&q=85",
  fauna: "https://images.unsplash.com/photo-1608093425068-0715d1e64e1a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxzZWElMjBsaW9uJTIwY2FibyUyMHNhbiUyMGx1Y2FzfGVufDB8fHx8MTc3OTIyNTg3Nnww&ixlib=rb-4.1.0&q=85",
};

const tagStyle = {
  arco: "bg-amber-400 text-amber-950",
  sunset: "bg-orange-500 text-white",
  fauna: "bg-cyan-500 text-white",
};

export const Tours = () => {
  const { t, lang } = useLang();

  return (
    <section id="tours" className="py-20 sm:py-28 bg-white" data-testid="tours-section">
      <div className="container-tt">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.tours.eyebrow}</div>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight">
            {t.tours.title}
          </h2>
          <p className="text-slate-600 text-base lg:text-lg mt-4 leading-relaxed">{t.tours.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {t.tours.cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col bg-white border border-slate-200/70 rounded-3xl overflow-hidden hover:-translate-y-2 hover:shadow-tropical transition-all duration-500"
              data-testid={`tour-card-${card.id}`}
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={IMAGES[card.id]}
                  alt={card.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest ${tagStyle[card.id]}`}>
                  {card.tag}
                </span>
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-slate-800 text-xs font-bold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-700" />
                  {card.duration}
                </div>
              </div>

              <div className="flex flex-col flex-1 p-6 sm:p-7">
                <h3 className="font-display font-bold text-slate-900 text-2xl">{card.name}</h3>
                <p className="text-slate-600 mt-2 text-sm leading-relaxed">{card.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {card.highlights.slice(0, 4).map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-cyan-600 mt-0.5 flex-shrink-0" strokeWidth={3} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-slate-100 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-slate-500">{t.tours.from}</div>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="font-display font-extrabold text-3xl text-slate-900">${card.price}</span>
                      <span className="text-xs text-slate-500 font-semibold">MXN</span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{t.tours.perPerson}</div>
                  </div>
                  <a
                    href={buildWaLink(
                      lang === "es"
                        ? `Hola, me interesa el ${card.name} (desde $${card.price} MXN). ¿Me pueden dar disponibilidad?`
                        : `Hi! I'm interested in the ${card.name} (from $${card.price} MXN). Can you share availability?`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full btn-ocean text-sm font-bold shadow-tropical-sm hover:shadow-tropical transition-all"
                    data-testid={`tour-book-${card.id}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.tours.book}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
