'use client';

import { motion } from 'framer-motion';

interface BirdProps {
  x: string;
  y: string;
  delay: number;
  size?: number;
  duration?: number;
  floatOffset?: number;
  scale?: number;
  flip?: boolean;
  type?: 'top' | 'bottom';
}

function Bird({ x, y, delay, size = 60, duration = 4, floatOffset = 10, scale = 1, flip = false, type = 'top' }: BirdProps) {
  return (
    <motion.div
      initial={{ y: '100vh', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        y: { duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 1.2, delay }
      }}
      style={{ position: 'absolute', left: x, top: y }}
      className="pointer-events-none z-20"
    >
      <motion.div
        animate={{ 
          y: [-floatOffset, floatOffset, -floatOffset],
          x: [-floatOffset/2, floatOffset/2, -floatOffset/2],
        }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        className="relative scale-[0.5] sm:scale-[0.8] md:scale-100"
        style={{ scale }}
      >
        <div style={{ transform: flip ? 'scaleX(-1)' : 'none' }}>
          {type === 'top' ? (
            <svg width={size} height={size * 0.3} viewBox="0 0 43 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.184547 0.00157207C1.3409 0.0785971 9.20524 1.31197 13.0604 2.23725C16.9155 3.16252 20.9247 8.48212 21.85 8.71319C22.7753 8.94427 27.2466 8.4051 31.1018 8.09602C34.9569 7.78792 42.3582 12.0282 42.3582 12.0282C42.3582 13.6477 34.8789 11.18 32.2581 11.0259C29.6364 10.8719 25.5501 11.7201 24.7019 12.4133C23.8536 13.1075 22.2351 14.0328 20.8467 13.9558C19.4593 13.8788 15.5271 11.1029 15.141 10.5638C14.7549 10.0236 16.7605 9.79251 16.7605 9.79251C16.7605 9.79251 16.7605 9.79253 14.91 7.47983C13.0594 5.16713 8.97319 4.0878 6.27439 3.3936C3.57754 2.70038 -0.971803 -0.0754529 0.184547 0.00157207Z" fill="#00336B"/>
            </svg>
          ) : (
            <svg width={size} height={size * 0.6} viewBox="0 0 104 62" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M80.8727 29.9675C88.1729 27.2786 104.212 24.4933 103.349 23.6285C102.484 22.7636 82.0264 22.6673 74.6299 27.5656C69.0928 31.2334 59.6284 42.2742 55.2196 47.5931C53.6511 37.6668 49.8103 21.7199 45.197 16.3105C38.3174 8.24174 0 0 0 0C1.72776 4.41867 27.6619 15.7523 35.0349 21.1302C41.0928 25.5508 42.2054 44.9887 43.369 52.7488C38.7027 54.4746 35.6874 56.1631 38.17 57.767C42.5965 60.625 51.5321 62.1916 57.0535 61.4722C60.4815 61.024 70.8854 55.5164 69.9242 52.6388C69.5311 51.4594 67.3827 50.4785 64.4697 49.8948C68.3832 44.3419 75.2471 32.0393 80.8727 29.9675Z" fill="#00336B"/>
            </svg>
          )}
        </div>
        
        {type === 'bottom' && (
          <div className="absolute -bottom-1 right-[-10%] rotate-35 w-[28px] h-[16px] bg-[#007AFF] rounded-full border-[1.5px] border-white flex items-center justify-center shadow-sm">
            <div className="flex gap-[1.5px]">
              <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
              <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
              <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function DelayedBird({ side }: { side: 'left' | 'right' }) {
  const startX = side === 'left' ? '-15%' : '115%';
  const midX = '50%';
  const endX = side === 'left' ? '115%' : '-15%';
  
  const startY = '90%';
  const midY = '60%';
  const endY = '30%';
  
  const rotate = side === 'left' ? -25 : 25;

  return (
    <motion.div
      initial={{ left: startX, top: startY, opacity: 0, rotate }}
      animate={{ 
        left: [startX, midX, endX],
        top: [startY, midY, endY],
        opacity: [0, 1, 1, 0] 
      }}
      transition={{
        duration: 4,
        delay: 2.5,
        times: [0, 0.7, 1],
        ease: "linear"
      }}
      style={{ position: 'fixed', zIndex: 40 }}
      className="pointer-events-none scale-[0.4] sm:scale-[0.7] md:scale-100"
    >
      <div className="relative" style={{ transform: side === 'right' ? 'scaleX(-1)' : 'none' }}>
        <svg width="90" height="54" viewBox="0 0 104 62" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80.8727 29.9675C88.1729 27.2786 104.212 24.4933 103.349 23.6285C102.484 22.7636 82.0264 22.6673 74.6299 27.5656C69.0928 31.2334 59.6284 42.2742 55.2196 47.5931C53.6511 37.6668 49.8103 21.7199 45.197 16.3105C38.3174 8.24174 0 0 0 0C1.72776 4.41867 27.6619 15.7523 35.0349 21.1302C41.0928 25.5508 42.2054 44.9887 43.369 52.7488C38.7027 54.4746 35.6874 56.1631 38.17 57.767C42.5965 60.625 51.5321 62.1916 57.0535 61.4722C60.4815 61.024 70.8854 55.5164 69.9242 52.6388C69.5311 51.4594 67.3827 50.4785 64.4697 49.8948C68.3832 44.3419 75.2471 32.0393 80.8727 29.9675Z" fill="#00336B"/>
        </svg>
        <div className="absolute -bottom-1 right-[-10%] rotate-35 w-[28px] h-[16px] bg-[#007AFF] rounded-full border-[1.5px] border-white flex items-center justify-center shadow-sm">
          <div className="flex gap-[1.5px]">
            <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
            <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
            <div className="w-[2.5px] h-[2.5px] bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Birds() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden h-screen w-screen">
      <DelayedBird side="left" />
      <DelayedBird side="right" />
      
      <Bird x="15%" y="26%" delay={0.4} size={50} duration={6} floatOffset={10} scale={0.8} type="top" />
      <Bird x="26%" y="30%" delay={0.6} size={55} duration={5} floatOffset={8} scale={0.9} flip type="top" />
      <Bird x="73%" y="28%" delay={0.5} size={50} duration={7} floatOffset={12} scale={0.8} flip type="top" />
      <Bird x="75%" y="42%" delay={0.7} size={60} duration={6} floatOffset={10} scale={1.0} type="top" />

      <Bird x="20%" y="82%" delay={0.9} size={85} duration={4.5} floatOffset={10} scale={1.1} type="bottom" />
      <Bird x="36%" y="78%" delay={1.1} size={80} duration={5.5} floatOffset={8} scale={1.0} flip type="bottom" />
      <Bird x="67%" y="84%" delay={1.0} size={90} duration={4.8} floatOffset={12} scale={1.2} type="bottom" />
      <Bird x="86%" y="80%" delay={1.2} size={85} duration={5.2} floatOffset={10} scale={1.1} type="bottom" />
    </div>
  );
}
