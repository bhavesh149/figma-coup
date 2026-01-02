'use client';

import { motion } from 'framer-motion';
import { Apple } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center z-10 pt-20">
      <div className="max-w-[1000px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-[#007AFF]/10 rounded-full px-4 py-1.5 mb-6"
        >
          <div className="p-2 bg-[#007AFF] rounded-full flex items-center justify-center gap-1">
             <span className='bg-white w-1 h-1 rounded-full' />
             <span className='bg-white w-1 h-1 rounded-full' />
             <span className='bg-white w-1 h-1 rounded-full' />
          </div>
          <span className="text-[#007AFF] text-[13px] font-medium tracking-tight">#1 iMessage Automation Tool</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#1D2026] text-4xl sm:text-5xl md:text-[72px] font-bold leading-[1.15] mb-8 tracking-[-0.03em]"
        >
          <span className="text-[#007AFF]">iMessage</span> Automation
          <br />
          for Teams and AI
          <br />
          Workflows.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#1D2026]/60 text-base font-sans tracking-tight md:text-[18px] leading-[1.6] max-w-2xl mx-auto mb-12 font-medium"
        >
          Coup lets you, your team, or AI workflows send iMessages directly from
          <br className="hidden md:block" />
          your phone number, running securely on your Mac or Mac Mini.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#007AFF] text-white px-10 py-4 rounded-full text-[16px] font-bold shadow-[0_8px_24px_rgba(0,122,255,0.25)] w-full sm:w-auto hover:bg-[#0066FF] transition-all"
          >
            Get Started
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className=" backdrop-blur-sm border border-[#1D2026]/20 text-[#1D2026] px-8 py-4 rounded-full text-[16px] font-bold flex items-center justify-center gap-3 w-full sm:w-auto transition-all"
          >
            <Apple fill='#1D2026' className="w-6 h-6" />
            <div className="w-[1.5px] h-5 bg-[#1D2026]/10 mx-1.5" />
            <span className="tracking-tight">Download the Mac app</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
