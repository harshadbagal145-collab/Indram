import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Play, Instagram, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND_CONTACT, BTS_REELS, DISPATCH_MILESTONES } from '../data/indramData';
import { IndramCrest } from './BrandMotifs';

export const FoundingBrosStory: React.FC = () => {
  const directWa = `https://wa.me/${BRAND_CONTACT.whatsappPrimary}?text=${encodeURIComponent(
    `Hi! I visited the ${BRAND_CONTACT.brandName} website and want to discuss an order.`
  )}`;

  return (
    <>
      {/* Pan-India Dispatch & Founding Bros Story */}
      <section id="story" className="py-14 sm:py-20 lg:py-28 relative overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] sm:tracking-[0.24em] uppercase text-[#7A1414]">
              Founding Story • {BRAND_CONTACT.founders}
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#3D0606]">
              From Artisan Kitchens to Pan-India Brands
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#6B3E26]">
              Real craft, small batches, real dispatches. Track how {BRAND_CONTACT.brandName} supplies growing retail & white-label partners across India.
            </p>
          </motion.div>

          {/* 4-Card Dispatch Timeline */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {DISPATCH_MILESTONES.map((step, i) => (
              <motion.div
                key={step.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-[#FDFBF7] border border-[#C89B3C]/40 p-5 sm:p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1414]">
                      <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                      {step.city}
                    </span>
                    <span className="text-[11px] font-mono text-[#6B3E26]/70">0{i + 1}</span>
                  </div>

                  <p className="mt-4 sm:mt-5 font-serif text-3xl sm:text-4xl font-bold text-[#5C0A0A]">
                    {step.metric}
                  </p>
                  <h3 className="mt-1.5 sm:mt-2 font-serif text-xl font-bold text-[#2B1810]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#6B3E26] leading-relaxed">
                    {step.detail}
                  </p>
                </div>

                <div className="mt-5 sm:mt-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#7A1414] to-[#DFBE6F]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind-The-Scenes Reels Proof Strip */}
      <section id="bts" className="py-14 sm:py-16 lg:py-24 bg-[#F2E5CF]/50 border-t border-[#C89B3C]/25 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#7A1414]">
                Live From Our Bakery Floor
              </span>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#3D0606]">
                Behind Every Jar & Carton
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={BRAND_CONTACT.igFounders}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#5C0A0A]/30 bg-[#FDFBF7] px-4 py-2 min-h-[40px] text-xs font-semibold text-[#5C0A0A] hover:bg-[#5C0A0A] hover:text-[#FAF4E8] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                @crumb_founders
              </a>
              <a
                href={BRAND_CONTACT.igBrand}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#5C0A0A]/30 bg-[#FDFBF7] px-4 py-2 min-h-[40px] text-xs font-semibold text-[#5C0A0A] hover:bg-[#5C0A0A] hover:text-[#FAF4E8] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                @crumbandco_mock
              </a>
            </div>
          </div>

          {/* Swipeable horizontal reel strip on mobile, 2x2 / 4-col grid on tablet/desktop */}
          <div className="mt-8 sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0">
            {BTS_REELS.map((reel, idx) => (
              <motion.a
                key={reel.title}
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group relative w-[78vw] max-w-[285px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-3xl overflow-hidden bg-gradient-to-b from-[#5C0A0A] to-[#2B1810] p-5 sm:p-6 text-[#FAF4E8] min-h-[235px] sm:min-h-[260px] flex flex-col justify-between border border-[#DFBE6F]/30 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#DFBE6F]/20 border border-[#DFBE6F]/40 text-[11px] font-semibold text-[#DFBE6F]">
                    {reel.tag}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#FAF4E8]/15 group-hover:bg-[#DFBE6F] group-hover:text-[#2B1810] flex items-center justify-center transition-colors">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#DFBE6F] font-semibold">
                    {reel.viewsMetric}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold leading-snug">
                    {reel.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#FAF4E8]/75">{reel.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#DFBE6F] group-hover:underline">
                    Watch Reel <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA (extra bottom padding on mobile so floating WhatsApp button never overlaps) */}
      <footer className="bg-[#2B1810] text-[#FAF4E8] pt-12 sm:pt-16 pb-24 sm:pb-12 border-t border-[#C89B3C]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#5C0A0A] to-[#7A1414] border border-[#DFBE6F]/35 p-6 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 shadow-2xl">
            <div>
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#DFBE6F]">
                Goodness in Every Bite • {BRAND_CONTACT.city}
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold leading-tight">
                Ready to Order Retail Jars or Launch Your Cookie Brand?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#FAF4E8]/80 max-w-xl leading-relaxed">
                Speak directly with our team for wholesale pricing, sample tasting jars, or festive corporate gifting.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={directWa}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#DFBE6F] hover:bg-[#FAF4E8] text-[#2B1810] px-7 py-3.5 min-h-[48px] text-sm font-bold transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#FAF4E8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF4E8]/70 text-center sm:text-left">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <IndramCrest className="w-8 h-6" />
              <span className="font-serif text-lg tracking-[0.2em] text-[#DFBE6F] font-semibold">
                {BRAND_CONTACT.brandName}
              </span>
              <span>• Founders: {BRAND_CONTACT.founders}</span>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-5">
              <a href={`tel:${BRAND_CONTACT.whatsappPrimary}`} className="inline-flex items-center gap-1.5 py-1 hover:text-[#DFBE6F]">
                <Phone className="w-3.5 h-3.5" /> {BRAND_CONTACT.displayPhonePrimary}
              </a>
              <a href={`tel:${BRAND_CONTACT.whatsappSecondary}`} className="inline-flex items-center gap-1.5 py-1 hover:text-[#DFBE6F]">
                <Phone className="w-3.5 h-3.5" /> {BRAND_CONTACT.displayPhoneSecondary}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Action */}
      <motion.a
        href={directWa}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.35 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#5C0A0A] text-[#FAF4E8] border border-[#DFBE6F]/60 px-4 sm:px-5 py-2.5 sm:py-3 min-h-[44px] shadow-2xl hover:bg-[#7A1414] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#DFBE6F]" />
        <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase">Order / Quote</span>
      </motion.a>
    </>
  );
};
