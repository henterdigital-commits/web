import React from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { HelpCircle } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export const FAQ = () => {
  const { t } = useLang();

  return (
    <section id="faq" className="py-20 sm:py-28 bg-gradient-to-b from-sky-50/40 to-white" data-testid="faq-section">
      <div className="container-tt">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="text-sky-700 text-xs sm:text-sm font-bold tracking-widest">{t.faq.eyebrow}</div>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-5xl mt-3 tracking-tight leading-tight">
              {t.faq.title}
            </h2>
            <div className="mt-6 p-5 rounded-3xl bg-white border border-slate-200/60 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-sky-700 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 leading-relaxed">
                ¿No encuentras tu pregunta? Escríbenos por WhatsApp y te respondemos personalmente.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
              {t.faq.items.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-white border border-slate-200/60 rounded-3xl px-6 sm:px-7 data-[state=open]:shadow-tropical-sm"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left font-display font-bold text-base sm:text-lg text-slate-900 hover:no-underline py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-sm sm:text-base leading-relaxed pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
