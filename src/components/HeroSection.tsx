import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, PackageCheck } from 'lucide-react';
import { MughalArchOutline } from './BrandMotifs';
import { TRUST_PILLS, BRAND_CONTACT } from '../data/indramData';

export const HeroSection: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  return (
    <section id="top" className="relative pt-20 sm:pt-24 lg:pt-28 overflow-x-clip">
      {/* Warm Radial Spotlight */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] sm:w-[900px] h-[420px] sm:h-[600px] rounded-full opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(200,155,60,0.28) 0%, rgba(250,244,232,0) 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-14 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 min-w-0 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.85 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#FDFBF7] px-3.5 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#7A1414] shadow-xs max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
              <span className="truncate">{BRAND_CONTACT.city} • Retail, Gifting & White-Label</span>
            </motion.div>

            <div className="mt-5 sm:mt-6 overflow-hidden">
              <motion.h1
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[2.05rem] min-[360px]:text-[2.45rem] min-[400px]:text-[2.85rem] sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] text-[#3D0606]"
              >
                Thoughtfully Crafted.
                <span className="block italic font-semibold text-[#7A1414]">
                  Beautifully Packed.
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.08 }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#6B3E26] max-w-xl leading-relaxed"
            >
              From <strong className="text-[#2B1810]">200 g Hyderabadi Osmania & Desi Ghee Atta</strong> retail jars to{' '}
              <strong className="text-[#2B1810]">450+ jar pan-India white-label dispatches</strong>—{BRAND_CONTACT.brandName} delivers clean-label crunch with zero palm oil and zero trans fat.
            </motion.p>

            {/* Dual Journey CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.2 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <a
                href="#flavors"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5C0A0A] hover:bg-[#7A1414] text-[#FAF4E8] px-6 sm:px-7 py-3.5 min-h-[48px] text-sm font-semibold tracking-wide shadow-lg shadow-[#5C0A0A]/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore 5 Cookie Flavors
                <ArrowRight className="w-4 h-4 text-[#DFBE6F] transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#white-label"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#C89B3C] bg-[#FDFBF7]/85 hover:bg-[#C89B3C] text-[#5C0A0A] hover:text-[#2B1810] px-6 sm:px-7 py-3.5 min-h-[48px] text-sm font-semibold tracking-wide transition-all duration-300"
              >
                White-Label Your Brand
              </a>
            </motion.div>

            {/* Quick Proof Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 1.32 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-[#C89B3C]/30 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg"
            >
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#5C0A0A]">0g</p>
                <p className="text-[11px] sm:text-xs text-[#6B3E26] font-medium leading-snug">
                  Trans Fat & Palm Oil
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#5C0A0A]">450+</p>
                <p className="text-[11px] sm:text-xs text-[#6B3E26] font-medium leading-snug">
                  Jars / White-Label
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#5C0A0A]">4 Mo.</p>
                <p className="text-[11px] sm:text-xs text-[#6B3E26] font-medium leading-snug">
                  Fresh Shelf Life
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Tilt Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="lg:col-span-6 min-w-0 relative flex justify-center items-center py-3 sm:py-6"
            style={{ perspective: 1100 }}
          >
            {/* Mughal Arch Decorative Backdrop */}
            <MughalArchOutline className="w-[300px] sm:w-[430px] h-auto text-[#C89B3C]/45 absolute pointer-events-none" />

            <motion.div
              animate={{ rotateX: tilt.y, rotateY: tilt.x }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              className="relative w-full max-w-[290px] sm:max-w-[390px] rounded-t-[160px] sm:rounded-t-[200px] rounded-b-3xl p-2.5 sm:p-3 bg-gradient-to-b from-[#DFBE6F]/45 via-[#FAF4E8] to-[#C89B3C]/35 shadow-2xl shadow-[#5C0A0A]/15 border border-[#C89B3C]/50"
            >
              <div className="overflow-hidden rounded-t-[150px] sm:rounded-t-[190px] rounded-b-2xl aspect-[4/4.5] bg-[#F2E5CF]">
                <img
                  src="/images/hero-osmania.jpg"
                  alt="Osmania Cookies in copper-lid 200g jar with brass chai cup"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover scale-[1.03] hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge 1 - safe inside viewport on 320px+ */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1 sm:-left-9 top-1/4 bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C89B3C]/40 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2 sm:gap-2.5"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5C0A0A] text-[#DFBE6F] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#5C0A0A] leading-tight">
                    Clean Label
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#6B3E26]">No Added Colour</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 - safe inside viewport on 320px+ */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute right-1 sm:-right-7 bottom-6 sm:bottom-10 bg-[#5C0A0A] text-[#FAF4E8] border border-[#DFBE6F]/50 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-xl flex items-center gap-2 sm:gap-2.5"
              >
                <PackageCheck className="w-4 h-4 text-[#DFBE6F] shrink-0" />
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold tracking-wide leading-tight">
                    105 kg+ Orders
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#FAF4E8]/75">Pan-India Dispatch</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Continuous Marquee Trust Bar */}
      <div className="bg-[#5C0A0A] border-y border-[#C89B3C]/40 py-3 sm:py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-6 sm:gap-10">
          {[...TRUST_PILLS, ...TRUST_PILLS, ...TRUST_PILLS].map((pill, idx) => (
            <div key={idx} className="flex items-center gap-6 sm:gap-10 shrink-0">
              <span className="text-[11px] sm:text-sm font-semibold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#FAF4E8]">
                {pill}
              </span>
              <span className="text-[#DFBE6F] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
