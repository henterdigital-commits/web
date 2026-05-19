import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1583196694969-9d12361fc647?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwzfHxlbCUyMGFyY28lMjBjYWJvJTIwc2FuJTIwbHVjYXN8ZW58MHx8fHwxNzc5MjI1ODc2fDA&ixlib=rb-4.1.0&q=85",
    span: "row-span-2 col-span-1",
    alt: "El Arco",
  },
  {
    src: "https://images.unsplash.com/photo-1604064412467-af16406b5ba5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwyfHxib2F0JTIwdG91ciUyMHN1bnNldCUyMG9jZWFufGVufDB8fHx8MTc3OTIyNTg3Nnww&ixlib=rb-4.1.0&q=85",
    span: "col-span-1",
    alt: "Atardecer",
  },
  {
    src: "https://images.unsplash.com/photo-1608093425068-0715d1e64e1a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxzZWElMjBsaW9uJTIwY2FibyUyMHNhbiUyMGx1Y2FzfGVufDB8fHx8MTc3OTIyNTg3Nnww&ixlib=rb-4.1.0&q=85",
    span: "col-span-1",
    alt: "Lobos marinos",
  },
  {
    src: "https://images.pexels.com/photos/17908152/pexels-photo-17908152.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    span: "col-span-2 row-span-1",
    alt: "El Arco vista lateral",
  },
  {
    src: "https://images.pexels.com/photos/31689200/pexels-photo-31689200.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    span: "col-span-1 row-span-1",
    alt: "Playa Cabo",
  },
  {
    src: "https://images.unsplash.com/photo-1778109375899-078e1f741422?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwzfHxib2F0JTIwdG91ciUyMHN1bnNldCUyMG9jZWFufGVufDB8fHx8MTc3OTIyNTg3Nnww&ixlib=rb-4.1.0&q=85",
    span: "col-span-1 row-span-1",
    alt: "Atardecer bahía",
  },
];

export const Gallery = () => {
  const { t } = useLang();

  return (
    <section id="galeria" className="py-20 sm:py-28 bg-gradient-to-b from-white to-sky-50/40" data-testid="gallery-section">
      <div className="container-tt">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.gallery.eyebrow}</div>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight">
              {t.gallery.title}
            </h2>
            <p className="text-slate-600 text-base lg:text-lg mt-4 leading-relaxed">{t.gallery.subtitle}</p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 grid-rows-[180px_180px_180px_180px] sm:grid-rows-[220px_220px_220px_220px] gap-3 sm:gap-4 auto-rows-fr">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group overflow-hidden rounded-3xl ${img.span}`}
              data-testid={`gallery-img-${i}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-white text-xs font-semibold">
                <Instagram className="w-4 h-4" />
                <span>@tamaratourscabo</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
