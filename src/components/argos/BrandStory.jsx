import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { timelineEvents } from '@/lib/watchData';

export default function BrandStory() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Watch hand rotation based on scroll
  const watchHandRotation = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const dateBlur = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, 8]);
  const dateOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 1, 1, 0.2]);

  return (
    <section id="story" ref={sectionRef} className="relative bg-[#0A0A0C] py-32 md:py-40 overflow-hidden">
      {/* Background "Time-Travel" Date */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{ filter: `blur(${dateBlur}px)`, opacity: dateOpacity }}
      >
        <span className="font-heading text-[120px] sm:text-[200px] md:text-[350px] font-light text-[#C5A059]/5 italic">
          2025
        </span>
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.p
            className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Story
          </motion.p>
          <motion.h2
            className="font-heading text-4xl md:text-7xl font-light italic max-w-3xl mx-auto"
            style={{ color: '#E4E4E7' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Born in India,
            <br />
            <span className="not-italic">Crafted for the World</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C5A059]/20 to-transparent" />

          {timelineEvents.map((event, i) => (
            <TimelineItem key={event.year} event={event} index={i} isLeft={i % 2 === 0} />
          ))}
        </div>

        {/* Watch Hand */}
        <div className="flex justify-center mt-20">
          <motion.div className="relative w-24 h-24" style={{ rotate: watchHandRotation }}>
            {/* Watch hand SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#C5A059" strokeWidth="0.5" opacity="0.3" />
              <circle cx="50" cy="50" r="4" fill="#C5A059" />
              <line x1="50" y1="50" x2="50" y2="14" stroke="#C5A059" strokeWidth="2" strokeLinecap="round" />
              <line x1="50" y1="50" x2="64" y2="55" stroke="#C5A059" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ event, index, isLeft }) {
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={itemRef}
      className={`relative flex items-start gap-8 mb-16 md:mb-20 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Dot on timeline */}
      <div className="absolute left-6 md:left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-[#C5A059] shadow-[0_0_12px_rgba(197,160,89,0.4)] z-10" />

      {/* Content */}
      <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
        <span className="font-heading text-4xl sm:text-5xl md:text-7xl font-light italic text-[#C5A059]/20">
          {event.year}
        </span>
        <h3 className="font-heading text-xl sm:text-2xl md:text-3xl italic mt-2 mb-3" style={{ color: '#E4E4E7' }}>
          {event.title}
        </h3>
        <p className="text-[#9C9CA5] text-sm md:text-base leading-relaxed font-body max-w-md">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}