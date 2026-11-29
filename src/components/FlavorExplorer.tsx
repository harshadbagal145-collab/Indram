import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Clock, Weight, CheckCircle2, MessageCircle } from 'lucide-react';
import { COOKIE_SKUS, BRAND_CONTACT } from '../data/indramData';
import { IndramCrest, VegBadge } from './BrandMotifs';

export const FlavorExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COOKIE_SKUS[0].id);
  const active = COOKIE_SKUS.find((c) => c.id === selectedId) || COOKIE_SKUS[0];

  const orderUrl = `https://wa.me/${BRAND_CONTACT.whatsappPrimary}?text=${encodeURIComponent(
    `Hi ${BRAND_CONTACT.brandName}! I want to enquire about ${active.name} (${active.weight}). Please share pricing and availability.`
  )}`;

  return (
    <section id="flavors" className="py-14 sm:py-20 lg:py-28 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] sm:tracking-[0.25em] uppercase text-[#7A1414]">
            The Artisanal Cookie Lineup
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#3D0606]">
            Pick Your Chai-Time Crunch
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[#6B3E26] text-sm sm:text-base">
            Every signature cookie variety is crafted without palm oil, trans fat, or artificial colours—packed in clear copper-lidded jars for retail & bulk supply.
          </p>
        </motion.div>

        {/* Interactive Flavor Selector Tabs (Horizontal swipe on mobile, centered wrap on tablet/desktop) */}
        <div className="mt-7 sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar snap-x pb-2">
          {COOKIE_SKUS.map((sku) => {
            const isActive = sku.id === selectedId;
            return (
              <button
                key={sku.id}
                onClick={() => setSelectedId(sku.id)}
                className={`relative shrink-0 snap-start px-4 sm:px-5 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-[#FAF4E8]'
                    : 'text-[#5C0A0A] bg-[#FDFBF7] border border-[#C89B3C]/40 hover:border-[#7A1414]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFlavorPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#5C0A0A] shadow-md"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                  {sku.name}
                  {sku.b2bPopular && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-[#DFBE6F] text-[#2B1810]' : 'bg-[#F2E5CF] text-[#7A1414]'
                      }`}
                    >
                      B2B Hit
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase (Active card first on mobile!) */}
        <div className="mt-6 sm:mt-10 grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Active Flavor Card (order-1 on mobile, order-2 on lg) */}
          <div className="lg:col-span-7 min-w-0 order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-3xl border border-[#C89B3C]/50 bg-gradient-to-br ${active.accentBg} p-5 sm:p-8 lg:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden`}
              >
                {/* Watermark Crest */}
                <IndramCrest
                  className="w-36 h-28 sm:w-44 sm:h-32 absolute -right-6 -top-4 opacity-10 pointer-events-none"
                  strokeColor="#5C0A0A"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5C0A0A] text-[#DFBE6F] text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
                      {active.tag}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5C0A0A]">
                      <VegBadge />
                      <span>100% Vegetarian</span>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 flex items-center gap-4 sm:gap-6">
                    {/* Stylized Cookie Medallion */}
                    <motion.div
                      initial={{ rotate: -18, scale: 0.85 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                      className="w-16 h-16 sm:w-24 sm:h-24 shrink-0 rounded-full shadow-lg border-4 border-[#FDFBF7] flex items-center justify-center relative"
                      style={{
                        background: `radial-gradient(circle at 35% 30%, #F3D19B, ${active.cookieColor} 68%, #8F5422)`,
                      }}
                    >
                      <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border border-dashed border-[#5C0A0A]/25 flex flex-col items-center justify-center gap-1 sm:gap-1.5">
                        <span className="w-7 sm:w-10 h-[2px] rounded bg-[#6B3E26]/35" />
                        <span className="w-8 sm:w-12 h-[2px] rounded bg-[#6B3E26]/35" />
                        <span className="w-7 sm:w-10 h-[2px] rounded bg-[#6B3E26]/35" />
                      </div>
                    </motion.div>

                    <div className="min-w-0">
                      <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#3D0606] leading-tight">
                        {active.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium italic text-[#7A1414] mt-0.5">
                        {active.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#2B1810]/90 leading-relaxed">
                    {active.description}
                  </p>

                  {/* Staggered Nutrition & USP Badges */}
                  <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                    {active.badges.map((badge, i) => (
                      <motion.div
                        key={badge}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * i, duration: 0.28 }}
                        className="rounded-xl bg-[#FDFBF7]/90 border border-[#C89B3C]/35 px-2.5 sm:px-3 py-2 sm:py-2.5 flex items-center gap-2 shadow-xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A1414] shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold text-[#2B1810] leading-tight">
                          {badge}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Metadata Specs + CTA */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#C89B3C]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-5 text-xs text-[#6B3E26]">
                    <div className="flex items-center gap-2">
                      <Weight className="w-4 h-4 text-[#7A1414] shrink-0" />
                      <span>
                        Pack: <strong className="text-[#2B1810]">{active.weight}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-[#7A1414] shrink-0" />
                      <span>
                        Pair: <strong className="text-[#2B1810]">{active.pairing}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#7A1414] shrink-0" />
                      <span>
                        Shelf Life: <strong className="text-[#2B1810]">4 Months</strong>
                      </span>
                    </div>
                  </div>

                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5C0A0A] hover:bg-[#7A1414] text-[#FAF4E8] px-6 py-3.5 min-h-[46px] text-xs font-semibold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DFBE6F]" />
                    Order This Jar
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Editorial Flatlay Studio Image + Keep the Crunch Card (order-2 on mobile, order-1 on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 min-w-0 order-2 lg:order-1 flex flex-col justify-between rounded-3xl overflow-hidden border border-[#C89B3C]/40 bg-[#FDFBF7] shadow-xl"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src="/images/cookies-assortment.jpg"
                alt="Signature cookie varieties on marble"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3.5 left-3.5 bg-[#FAF4E8]/92 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#C89B3C]/40 text-xs font-semibold text-[#5C0A0A]">
                All 5 Signature Varieties
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-gradient-to-br from-[#FAF4E8] to-[#F2E5CF]/70">
              <div className="flex items-center justify-between">
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#7A1414]">
                  Keep The Crunch • Care Guide
                </p>
                <VegBadge />
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#2B1810]/85 leading-relaxed">
                <strong>Best before 4 months</strong> from manufacturing. After opening, transfer to an airtight container and enjoy within <strong>30 days</strong> for peak crunch.
              </p>
              <div className="mt-4 pt-3 border-t border-[#C89B3C]/25 flex items-center justify-between gap-2 text-xs text-[#6B3E26]">
                <span>Coming Soon Category:</span>
                <span className="font-semibold text-[#5C0A0A] bg-[#DFBE6F]/30 px-2.5 py-1 rounded-full">
                  Artisanal Chocolates
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
