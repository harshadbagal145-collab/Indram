import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { IndramCrest } from './BrandMotifs';
import { BRAND_CONTACT } from '../data/indramData';

const NAV_LINKS = [
  { label: 'Cookies', href: '#flavors' },
  { label: 'White-Label Studio', href: '#white-label' },
  { label: 'Gift Hampers', href: '#gifting' },
  { label: 'Founding Bros', href: '#story' },
  { label: 'Reels & Proof', href: '#bts' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waQuoteUrl = `https://wa.me/${BRAND_CONTACT.whatsappPrimary}?text=${encodeURIComponent(
    `Hi! I saw the ${BRAND_CONTACT.brandName} website and would like to enquire about cookies / white-label bulk orders.`
  )}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF4E8]/95 backdrop-blur-md border-b border-[#C89B3C]/25 shadow-sm py-2.5'
          : 'bg-[#FAF4E8]/70 backdrop-blur-xs md:bg-transparent md:backdrop-blur-none py-3 md:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <IndramCrest className="w-8 h-7 sm:w-10 sm:h-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.16em] sm:tracking-[0.18em] text-[#5C0A0A] block">
              {BRAND_CONTACT.brandName}
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-[#6B3E26] font-medium">
              Artisan Bakery
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#2B1810]/85 hover:text-[#7A1414] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C89B3C] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={waQuoteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#5C0A0A] hover:bg-[#7A1414] text-[#FAF4E8] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#DFBE6F]" />
            Bulk & Retail Enquiry
          </a>
        </div>

        {/* Mobile / Tablet Quick Action + Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={waQuoteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5C0A0A] text-[#FAF4E8] px-3.5 py-2 text-[11px] font-semibold tracking-wider uppercase shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#DFBE6F]" />
            <span className="hidden min-[380px]:inline">Quote</span>
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#5C0A0A] hover:bg-[#F2E5CF] active:scale-95 transition-transform"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#FAF4E8] border-b border-[#C89B3C]/30 px-5 pb-6 pt-2 overflow-hidden shadow-lg"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-[#2B1810] border-b border-[#C89B3C]/15 active:text-[#7A1414]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={waQuoteUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5C0A0A] text-[#FAF4E8] px-4 py-3 text-xs font-semibold tracking-wider uppercase min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFBE6F]" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${BRAND_CONTACT.whatsappPrimary}`}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5C0A0A]/40 bg-[#FDFBF7] text-[#5C0A0A] px-4 py-3 text-xs font-semibold tracking-wider uppercase min-h-[44px]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
