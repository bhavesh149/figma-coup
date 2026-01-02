'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Use Case', href: '#use-case' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-6 flex justify-center pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[1200px] bg-white rounded-full shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-white/40 backdrop-blur-md pointer-events-auto px-6 md:px-10 h-[76px] flex items-center justify-between"
      >
        <div className="flex items-center gap-1">
          <div className="relative w-7 h-7 flex items-center justify-center">
            <svg width="26" height="34" viewBox="0 0 26 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 0C19.4624 0 24.8224 4.71567 25.8291 10.8936H15.415V27.8936H26V34H0V13C1.28854e-07 5.82034 5.82035 6.33943e-05 13 0Z" fill="#1D2026"/>
            </svg>
          </div>
          <span className="text-[#1D2026] font-extrabold text-[24px] tracking-tight">coup.</span>
        </div>

        <div className="hidden md:flex items-center space-x-14">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[#6B7280] hover:text-[#1D2026] transition-colors text-[16px] font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#007AFF] text-white px-9 py-3 rounded-full text-[16px] font-bold hover:bg-[#0066FF] transition-colors shadow-[0_4px_14px_rgba(0,122,255,0.3)]"
          >
            Contact Sales
          </motion.button>
        </div>

        <button 
          className="md:hidden text-[#1D2026]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="absolute top-24 left-0 right-0 bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 flex flex-col gap-5 md:hidden pointer-events-auto"
            >
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#6B7280] hover:text-[#1D2026] py-2 text-xl font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button className="w-full bg-[#007AFF] text-white py-5 rounded-2xl text-xl font-bold mt-4 shadow-lg">
                Contact Sales
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
