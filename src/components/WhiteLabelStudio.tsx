import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Layers, Package } from 'lucide-react';
import { B2B_VARIETIES, BRAND_CONTACT, LABEL_THEMES } from '../data/indramData';
import { IndramCrest, VegBadge } from './BrandMotifs';

export const WhiteLabelStudio: React.FC = () => {
  const [customBrand, setCustomBrand] = useState('YOUR BRAND');
  const [customTagline, setCustomTagline] = useState('Artisanal Chai Cookies');
  const [selectedCookie, setSelectedCookie] = useState(B2B_VARIETIES[0]);
  const [themeId, setThemeId] = useState(LABEL_THEMES[0].id);
  const [jarCount, setJarCount] = useState(250);

  const theme = LABEL_THEMES.find((t) => t.id === themeId) || LABEL_THEMES[0];
  const estimatedKg = Math.round(jarCount * 0.2);

  const quoteUrl = `https://wa.me/${BRAND_CONTACT.whatsappPrimary}?text=${encodeURIComponent(
    `Hi Aman & Inder! I'd like a White-Label Cookie Quote:\n• Brand Name: ${customBrand || 'My Brand'}\n• Cookie Variety: ${selectedCookie}\n• Label Style: ${theme.name}\n• Quantity: ${jarCount} Jars (~${estimatedKg} kg)`
  )}`;

  return (
    <section
      id="white-label"
      className="py-14 sm:py-20 lg:py-28 bg-[#3D0606] text-[#FAF4E8] relative overflow-x-clip"
    >
      {/* Subtle Radial Glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[420px] sm:w-[680px] h-[420px] sm:h-[680px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C89B3C 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-[0.22em] sm:tracking-[0.24em] uppercase text-[#DFBE6F]">
              <Sparkles className="w-3.5 h-3.5" />
              B2B & Private Label Studio
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#FAF4E8]">
              Your Brand. Your Labels.
              <span className="block italic text-[#DFBE6F]">Our Cookie Supply.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#FAF4E8]/80 max-w-md leading-relaxed">
            Preview your own brand on our copper-capped clear jars in real time. We bake, pack, label, and dispatch bulk batches pan-India.
          </p>
        </motion.div>

        {/* Studio Interactive Grid (Live Jar visible immediately above controls on mobile!) */}
        <div className="mt-8 sm:mt-12 grid lg:grid-cols-12 gap-8 items-center">
          {/* Live Interactive 3D-Styled Jar Mockup (order-1 on mobile, order-2 on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 min-w-0 order-1 lg:order-2 flex flex-col items-center justify-center py-2 sm:py-6"
          >
            <div className="mb-3 sm:hidden inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#DFBE6F] bg-[#FAF4E8]/10 px-3 py-1 rounded-full border border-[#DFBE6F]/30">
              Live Jar Preview — Edit Below
            </div>

            <motion.div
              whileHover={{ rotateY: 6, rotateX: -3, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="relative w-[248px] min-[380px]:w-[276px] sm:w-[316px] flex flex-col items-center"
              style={{ perspective: 900 }}
            >
              {/* Metallic Copper/Bronze Screw Lid */}
              <div className="w-[196px] min-[380px]:w-[216px] sm:w-[246px] h-10 sm:h-12 rounded-t-xl bg-gradient-to-r from-[#874B21] via-[#D89457] to-[#7D441D] border-b-2 border-[#592D10] shadow-lg relative overflow-hidden">
                <div className="absolute inset-x-0 top-2 h-[2px] bg-white/30" />
                <div className="absolute inset-x-0 bottom-2.5 h-[1.5px] bg-black/25" />
                <div className="h-full w-full opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_6px,#000_6px,#000_7px)]" />
              </div>

              {/* Jar Neck */}
              <div className="w-[186px] min-[380px]:w-[206px] sm:w-[234px] h-2.5 sm:h-3 bg-gradient-to-r from-[#DFD3C3]/40 via-white/50 to-[#DFD3C3]/35 border-x border-white/40" />

              {/* Clear PET Jar Body */}
              <div className="w-[214px] min-[380px]:w-[238px] sm:w-[272px] h-[272px] min-[380px]:h-[300px] sm:h-[330px] rounded-2xl bg-gradient-to-r from-white/20 via-white/10 to-black/15 border border-white/35 shadow-2xl relative overflow-hidden flex flex-col justify-between backdrop-blur-[2px]">
                {/* Cookie Texture Inside Jar */}
                <div
                  className="absolute inset-0 opacity-90"
                  style={{
                    background:
                      'radial-gradient(circle at 26% 18%, #E4B269 0 24px, #B97732 25px, transparent 26px), radial-gradient(circle at 65% 15%, #DFA659 0 26px, #A56626 27px, transparent 28px), radial-gradient(circle at 46% 24%, #ECC079 0 23px, #B97732 24px, transparent 25px), radial-gradient(circle at 25% 84%, #E4B269 0 25px, #A56626 26px, transparent 27px), radial-gradient(circle at 68% 86%, #DFA659 0 26px, #9D5E21 27px, transparent 28px), radial-gradient(circle at 48% 80%, #ECC079 0 24px, #B97732 25px, transparent 26px)',
                    backgroundColor: '#9E6227',
                  }}
                />

                {/* Glass Vertical Reflection */}
                <div className="pointer-events-none absolute inset-y-0 left-3 w-4 sm:w-5 bg-gradient-to-r from-white/35 to-transparent z-20" />
                <div className="pointer-events-none absolute inset-y-0 right-4 w-2 bg-gradient-to-r from-white/15 to-transparent z-20" />

                {/* Live Updating Wrap-Around Label */}
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0.75, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`relative z-10 my-auto mx-0 py-4 sm:py-5 px-4 sm:px-5 border-y-4 ${theme.bg} ${theme.text} ${theme.border} shadow-xl transition-colors duration-300`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] sm:text-[9px] tracking-[0.18em] uppercase opacity-75">
                      White-Label Preview
                    </span>
                    <VegBadge className="w-3.5 h-3.5" />
                  </div>

                  <div className="text-center">
                    <IndramCrest
                      className="w-8 h-6 sm:w-9 sm:h-7 mx-auto mb-1 opacity-85"
                      strokeColor={theme.id === 'heritage-cream' ? '#C89B3C' : '#DFBE6F'}
                    />
                    <h4
                      className={`font-serif font-bold uppercase leading-tight break-words ${
                        (customBrand || '').length > 13
                          ? 'text-base sm:text-xl tracking-[0.06em]'
                          : 'text-xl sm:text-3xl tracking-[0.1em]'
                      }`}
                    >
                      {customBrand || 'YOUR BRAND'}
                    </h4>
                    <p className="text-[9px] sm:text-[10px] tracking-[0.16em] uppercase opacity-80 mt-0.5 truncate">
                      {customTagline || 'Artisanal Cookies'}
                    </p>
                  </div>

                  <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-current/20 text-center">
                    <p className="font-serif text-sm sm:text-base font-semibold italic">
                      {selectedCookie}
                    </p>
                    <div className="mt-1.5 sm:mt-2 flex items-center justify-center gap-1.5 flex-wrap">
                      <span className={`text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full ${theme.accent}`}>
                        NO PALM OIL
                      </span>
                      <span className={`text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full ${theme.accent}`}>
                        0g TRANS FAT
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Shadow Base */}
              <div className="w-44 sm:w-56 h-4 sm:h-5 rounded-full bg-black/45 blur-md -mt-2" />
            </motion.div>

            {/* Capability Pills */}
            <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-[#FAF4E8]/80">
              <span className="inline-flex items-center gap-1.5 bg-[#FAF4E8]/8 px-3 py-1.5 rounded-full border border-[#DFBE6F]/25">
                <Layers className="w-3.5 h-3.5 text-[#DFBE6F] shrink-0" /> Custom & Unlabeled Jars
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FAF4E8]/8 px-3 py-1.5 rounded-full border border-[#DFBE6F]/25">
                <Package className="w-3.5 h-3.5 text-[#DFBE6F] shrink-0" /> Pan-India Carton Dispatch
              </span>
            </div>
          </motion.div>

          {/* Controls Card (order-2 on mobile, order-1 on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 min-w-0 order-2 lg:order-1 bg-[#FAF4E8]/6 backdrop-blur-md border border-[#DFBE6F]/25 rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6"
          >
            {/* Brand Name & Tagline */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFBE6F] mb-2">
                  1. Enter Your Brand Name
                </label>
                <input
                  type="text"
                  maxLength={22}
                  value={customBrand}
                  onChange={(e) => setCustomBrand(e.target.value)}
                  placeholder="e.g. JAIPUR BAKERY"
                  className="w-full rounded-xl bg-[#2B1810]/70 border border-[#DFBE6F]/35 px-4 py-3 min-h-[46px] text-sm text-[#FAF4E8] placeholder:text-[#FAF4E8]/40 focus:outline-none focus:border-[#DFBE6F]"
                />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFBE6F] mb-2">
                  Tagline / Subtitle
                </label>
                <input
                  type="text"
                  maxLength={28}
                  value={customTagline}
                  onChange={(e) => setCustomTagline(e.target.value)}
                  placeholder="e.g. Small Batch Cookies"
                  className="w-full rounded-xl bg-[#2B1810]/70 border border-[#DFBE6F]/35 px-4 py-3 min-h-[46px] text-sm text-[#FAF4E8] placeholder:text-[#FAF4E8]/40 focus:outline-none focus:border-[#DFBE6F]"
                />
              </div>
            </div>

            {/* Cookie Selection */}
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFBE6F] mb-2.5">
                2. Select Wholesale Cookie Recipe
              </label>
              <div className="flex flex-wrap gap-2">
                {B2B_VARIETIES.map((variety) => (
                  <button
                    key={variety}
                    onClick={() => setSelectedCookie(variety)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedCookie === variety
                        ? 'bg-[#DFBE6F] text-[#2B1810] shadow-md'
                        : 'bg-[#FAF4E8]/10 text-[#FAF4E8]/85 hover:bg-[#FAF4E8]/20'
                    }`}
                  >
                    {variety}
                  </button>
                ))}
              </div>
            </div>

            {/* Label Theme */}
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFBE6F] mb-2.5">
                3. Label Aesthetic
              </label>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2.5 sm:gap-3">
                {LABEL_THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id)}
                    className={`rounded-xl px-3 py-2.5 min-h-[44px] text-xs font-semibold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      themeId === t.id
                        ? 'border-[#DFBE6F] bg-[#DFBE6F]/15 text-[#DFBE6F]'
                        : 'border-[#FAF4E8]/15 text-[#FAF4E8]/75 hover:border-[#FAF4E8]/40'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full border border-white/40 shrink-0 ${t.bg}`} />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Batch Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFBE6F]">
                  4. Estimated Batch Size
                </label>
                <span className="text-sm font-bold text-[#FAF4E8]">
                  {jarCount} Jars <span className="text-[#DFBE6F]">(~{estimatedKg} kg)</span>
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={1000}
                step={25}
                value={jarCount}
                onChange={(e) => setJarCount(Number(e.target.value))}
                className="w-full h-2 accent-[#DFBE6F] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] sm:text-[11px] text-[#FAF4E8]/55 mt-1.5">
                <span>50 Jars (Trial)</span>
                <span>450 Jars (Indore)</span>
                <span>1,000 Jars</span>
              </div>
            </div>

            {/* Quote CTA */}
            <a
              href={quoteUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#DFBE6F] to-[#C89B3C] hover:brightness-110 text-[#2B1810] px-6 py-4 min-h-[50px] text-xs sm:text-sm font-bold tracking-wide shadow-xl transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Request White-Label Quote on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
