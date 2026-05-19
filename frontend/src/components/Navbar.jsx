import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Anchor } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { buildWaLink, SITE } from "../i18n";

const links = [
  { id: "tours", key: "tours" },
  { id: "experiencias", key: "experiences" },
  { id: "nosotros", key: "about" },
  { id: "galeria", key: "gallery" },
  { id: "faq", key: "faq" },
  { id: "contacto", key: "contact" },
];

export const Navbar = () => {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = scrolled
    ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/60 shadow-tropical-sm"
    : "bg-transparent border-b border-transparent";

  const linkColor = scrolled ? "text-slate-700 hover:text-sky-700" : "text-white/95 hover:text-white";
  const brandColor = scrolled ? "text-slate-900" : "text-white";

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClass}`}
      data-testid="navbar"
    >
      <div className="container-tt flex items-center justify-between h-16 sm:h-20">
        <button
          onClick={() => handleNav("hero")}
          className={`flex items-center gap-2.5 ${brandColor} transition-colors`}
          data-testid="brand-logo-btn"
        >
          <span className={`w-9 h-9 rounded-2xl flex items-center justify-center ${scrolled ? "badge-gradient" : "bg-white/15 backdrop-blur-md border border-white/30"}`}>
            <Anchor className="w-5 h-5 text-white" strokeWidth={2.5} />
          </span>
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">{SITE.brand}</span>
        </button>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className={`text-sm font-semibold transition-colors ${linkColor}`}
              data-testid={`nav-link-${l.id}`}
            >
              {t.nav[l.key]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggle}
            className={`px-3 py-2 text-xs font-bold rounded-full border transition-all ${scrolled ? "border-slate-300 text-slate-700 hover:border-sky-500 hover:text-sky-700" : "border-white/40 text-white hover:bg-white/10"}`}
            data-testid="lang-toggle-btn"
          >
            {lang === "es" ? "ES · EN" : "EN · ES"}
          </button>

          <a
            href={buildWaLink(lang === "es" ? "Hola, me gustaría reservar un tour." : "Hi, I'd like to book a tour.")}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full btn-ocean text-sm font-bold shadow-tropical-sm hover:shadow-tropical transition-all"
            data-testid="navbar-book-btn"
          >
            {t.nav.book}
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"}`}
            data-testid="mobile-menu-toggle"
            aria-label="menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200"
            data-testid="mobile-menu"
          >
            <div className="container-tt py-4 flex flex-col gap-1">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => handleNav(l.id)}
                  className="text-left px-3 py-3 rounded-xl text-slate-800 font-semibold hover:bg-sky-50"
                  data-testid={`mobile-nav-link-${l.id}`}
                >
                  {t.nav[l.key]}
                </button>
              ))}
              <a
                href={buildWaLink(lang === "es" ? "Hola, me gustaría reservar un tour." : "Hi, I'd like to book a tour.")}
                target="_blank"
                rel="noreferrer"
                className="mt-2 px-4 py-3 rounded-2xl btn-ocean text-center font-bold"
                data-testid="mobile-book-btn"
              >
                {t.nav.book}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
