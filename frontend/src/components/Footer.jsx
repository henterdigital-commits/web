import React from "react";
import { Anchor, Instagram, Facebook, MapPin, Mail, Phone } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { SITE, buildWaLink } from "../i18n";

export const Footer = () => {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8" data-testid="footer">
      <div className="container-tt">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl badge-gradient flex items-center justify-center">
                <Anchor className="w-5 h-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display font-extrabold text-xl">{SITE.brandFull}</span>
            </div>
            <p className="mt-4 text-slate-400 max-w-md leading-relaxed">{t.footer.tagline}</p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors" aria-label="instagram" data-testid="footer-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors" aria-label="facebook" data-testid="footer-facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold tracking-widest text-slate-400 mb-4">{t.nav.tours}</div>
            <ul className="space-y-2.5">
              {t.tours.cards.map((c) => (
                <li key={c.id}>
                  <a
                    href={buildWaLink(lang === "es" ? `Hola, me interesa el ${c.name}` : `Hi, I'm interested in the ${c.name}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-cyan-300 text-sm transition-colors"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold tracking-widest text-slate-400 mb-4">{t.nav.contact}</div>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5 items-start text-slate-300">
                <Phone className="w-4 h-4 mt-0.5 text-cyan-400" />
                <a href={buildWaLink("")} target="_blank" rel="noreferrer" className="hover:text-white">{SITE.whatsappDisplay}</a>
              </li>
              <li className="flex gap-2.5 items-start text-slate-300">
                <Mail className="w-4 h-4 mt-0.5 text-cyan-400" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              <li className="flex gap-2.5 items-start text-slate-300">
                <MapPin className="w-4 h-4 mt-0.5 text-cyan-400" />
                <span>{t.contact.locationValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-slate-500 text-xs">
          <div>© {year} {SITE.brandFull}. {t.footer.rights}</div>
          <div>Marina Cabo San Lucas · BCS · México</div>
        </div>
      </div>
    </footer>
  );
};
