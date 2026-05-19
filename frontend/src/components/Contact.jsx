import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock, Phone, Loader2 } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { buildWaLink, SITE } from "../i18n";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: "", email: "", phone: "", tour_interest: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, form);
      const waMsg =
        (lang === "es" ? "Hola Tamara Tours 👋\n\n" : "Hi Tamara Tours 👋\n\n") +
        `${lang === "es" ? "Nombre" : "Name"}: ${form.name}\n` +
        `Email: ${form.email}` +
        (form.phone ? `\n${lang === "es" ? "Teléfono" : "Phone"}: ${form.phone}` : "") +
        (form.tour_interest ? `\nTour: ${form.tour_interest}` : "") +
        `\n\n${form.message}`;
      window.open(buildWaLink(waMsg), "_blank");
      toast.success(t.contact.form.success);
      setForm({ name: "", email: "", phone: "", tour_interest: "", message: "" });
    } catch (err) {
      toast.error(t.contact.form.error);
    } finally {
      setSubmitting(false);
    }
  };

  const cards = [
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: SITE.whatsappDisplay,
      href: buildWaLink(lang === "es" ? "Hola, me gustaría más información." : "Hi, I'd like more info."),
      color: "bg-emerald-500",
      testId: "contact-whatsapp",
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      color: "bg-sky-600",
      testId: "contact-email",
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: t.contact.locationValue,
      href: SITE.mapsUrl,
      color: "bg-orange-500",
      testId: "contact-location",
    },
  ];

  return (
    <section id="contacto" className="py-20 sm:py-28 bg-gradient-to-b from-white via-sky-50/40 to-cyan-50/30" data-testid="contact-section">
      <div className="container-tt">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.contact.eyebrow}</div>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-slate-600 text-base lg:text-lg mt-4 leading-relaxed">{t.contact.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={i}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/60 hover:shadow-tropical hover:-translate-y-0.5 transition-all"
                  data-testid={c.testId}
                >
                  <div className={`w-14 h-14 rounded-2xl ${c.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-slate-500">{c.label}</div>
                    <div className="font-display font-bold text-slate-900 text-base sm:text-lg mt-0.5">{c.value}</div>
                  </div>
                </a>
              );
            })}

            <div className="p-6 rounded-3xl bg-white border border-slate-200/60" data-testid="contact-hours">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-700" />
                </div>
                <h4 className="font-display font-bold text-slate-900">{t.contact.hours}</h4>
              </div>
              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <div className="flex justify-between gap-4 pb-2 border-b border-slate-100">
                  <span>{t.contact.hoursMonFri.split("·")[0]}</span>
                  <span className="font-semibold">{t.contact.hoursMonFri.split("·")[1]}</span>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-slate-100">
                  <span>{t.contact.hoursSat.split("·")[0]}</span>
                  <span className="font-semibold">{t.contact.hoursSat.split("·")[1]}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>{t.contact.hoursSun.split("·")[0]}</span>
                  <span className="font-semibold">{t.contact.hoursSun.split("·")[1]}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/60 shadow-tropical-sm"
            data-testid="contact-form"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold tracking-widest text-slate-600 mb-2">{t.contact.form.name}</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none text-slate-900 transition-all"
                  data-testid="contact-input-name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold tracking-widest text-slate-600 mb-2">{t.contact.form.email}</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none text-slate-900 transition-all"
                    data-testid="contact-input-email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-slate-600 mb-2">{t.contact.form.phone}</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none text-slate-900 transition-all"
                    data-testid="contact-input-phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-widest text-slate-600 mb-2">{t.contact.form.tour}</label>
                <select
                  name="tour_interest"
                  value={form.tour_interest}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none text-slate-900 transition-all bg-white"
                  data-testid="contact-input-tour"
                >
                  <option value="">—</option>
                  {t.tours.cards.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-widest text-slate-600 mb-2">{t.contact.form.message}</label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none text-slate-900 transition-all resize-none"
                  data-testid="contact-input-message"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold text-base transition-all shadow-tropical-sm hover:shadow-tropical disabled:opacity-60"
                data-testid="contact-submit-btn"
              >
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageCircle className="w-5 h-5" />}
                {t.contact.form.send}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
