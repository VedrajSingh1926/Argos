import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { pressLogos } from '@/lib/watchData';

export default function FeaturedOn() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-[#0A0A0C] overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#C5A059]/30 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#9C9CA5] text-xs tracking-[0.3em] uppercase mb-3">Recognized by the Watch World</p>
          <p className="text-[#C5A059]/60 text-sm italic font-heading max-w-md mx-auto">
            &ldquo;Argos delivers refined design, reliable movements, and impressive value — an exciting microbrand emerging from India.&rdquo;
          </p>
        </motion.div>

        {/* Logo Marquee */}
        <div className="relative">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#0A0A0C] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#0A0A0C] to-transparent pointer-events-none" />

          {/* Scrolling Row */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-16 md:gap-24 items-center flex-shrink-0"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              {[...pressLogos, ...pressLogos].map((logo, i) => (
                <div key={i} className="flex-shrink-0 h-10 md:h-12 flex items-center">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-full w-auto opacity-30 hover:opacity-60 transition-all duration-500 grayscale hover:grayscale-0"
                    style={{ filter: 'invert(0.7) brightness(1.5)' }}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}