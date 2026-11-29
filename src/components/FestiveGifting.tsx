import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Check, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../data/indramData';

const GIFT_OCCASIONS = [
  {
    id: 'diwali',
    label: 'Festive & Diwali Hampers',
    title: 'The Mughal-Arch 2-Jar Carry Hamper',
    desc: 'A crimson & metallic-gold carry box featuring lotus motifs and an arch display window—paired with 200 g Osmania & Desi Ghee Atta Cookies.',
    highlights: ['2 × 200 g Copper-Lidded Jars', 'Die-Cut Mughal Arch Window', 'Custom Corporate Sleeve Option'],
  },
  {
    id: 'corporate',
    label: 'Corporate & Client Gifting',
    title: 'Memorable, Clean-Label Client Gifts',
    desc: 'Stand out from generic sweets with zero-trans-fat, no-palm-oil artisanal cookies packaged for executive teams, events, and partner onboarding.',
    highlights: ['Bulk Orders (25 to 500+ Hampers)', 'Co-Branded Thank You Card', 'Pan-India Carton Delivery'],
  },
  {
    id: 'wedding',
    label: 'Wedding & Family Celebrations',
    title: 'Warm Heritage Hospitality in Every Box',
    desc: 'Ready-to-gift lotus-embossed carry boxes with handle—designed for room hampers, wedding welcome kits, and festive family visits.',
    highlights: ['Ready-to-Carry Gold Handle', '4-Month Freshness Guarantee', '100% Vegetarian Recipes'],
  },
];

export const FestiveGifting: React.FC = () => {
  const [occasionId, setOccasionId] = useState(GIFT_OCCASIONS[0].id);
  const current = GIFT_OCCASIONS.find((g) => g.id === occasionId) || GIFT_OCCASIONS[0];

  const hamperUrl = `https://wa.me/${BRAND_CONTACT.whatsappPrimary}?text=${encodeURIComponent(
    `Hi ${BRAND_CONTACT.brandName}! I'm interested in ${current.label} (${current.title}). Please share bulk/retail hamper pricing.`
  )}`;

  return (
    <section id="gifting" className="py-14 sm:py-20 lg:py-28 bg-[#F2E5CF]/55 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="relative max-w-[330px] sm:max-w-[390px] lg:max-w-none mx-auto rounded-3xl p-2.5 sm:p-3 bg-gradient-to-br from-[#DFBE6F]/50 via-[#FDFBF7] to-[#7A1414]/20 shadow-2xl border border-[#C89B3C]/50">
              <div className="overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src="/images/festive-hamper.jpg"
                  alt="Crimson and Gold Mughal Arch 2-Jar Cookie Gift Hamper"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#5C0A0A] text-[#DFBE6F] px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-lg whitespace-nowrap border border-[#DFBE6F]/40">
                2-Jar Luxury Carry Box
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Occasion Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 min-w-0"
          >
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#7A1414]">
              <Gift className="w-4 h-4 text-[#C89B3C]" />
              Premium Gifting
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#3D0606]">
              Unbox the Celebration
            </h2>

            {/* Occasion Tabs (horizontal swipe on mobile) */}
            <div className="mt-5 sm:mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {GIFT_OCCASIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setOccasionId(item.id)}
                  className={`shrink-0 px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    occasionId === item.id
                      ? 'bg-[#5C0A0A] text-[#FAF4E8] shadow-md'
                      : 'bg-[#FDFBF7] text-[#5C0A0A] border border-[#C89B3C]/40 hover:border-[#7A1414]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="mt-5 sm:mt-7 bg-[#FDFBF7] rounded-3xl p-5 sm:p-8 border border-[#C89B3C]/35 shadow-lg"
            >
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D0606]">
                {current.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#6B3E26] leading-relaxed">
                {current.desc}
              </p>

              <ul className="mt-4 sm:mt-5 space-y-2.5">
                {current.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#2B1810]">
                    <span className="w-5 h-5 rounded-full bg-[#7A1414]/10 text-[#7A1414] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={hamperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5C0A0A] hover:bg-[#7A1414] text-[#FAF4E8] px-6 sm:px-7 py-3.5 min-h-[48px] text-xs font-semibold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFBE6F]" />
                  Book Festive / Corporate Hampers
                </a>
                <span className="text-xs text-[#6B3E26] text-center sm:text-left">
                  Or call <strong className="text-[#5C0A0A]">{BRAND_CONTACT.displayPhonePrimary}</strong>
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
