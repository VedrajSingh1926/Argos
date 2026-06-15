import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Navbar from '@/components/argos/Navbar';
import CustomCursor from '@/components/argos/CustomCursor';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import { aboutData, timelineEvents } from '@/lib/watchData';

function TimelineItem({ event, index, isLeft }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-start gap-8 mb-16 md:mb-20 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute left-8 md:left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-[#C5A059] shadow-[0_0_12px_rgba(197,160,89,0.4)] z-10" />
      <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
        <span className="font-heading text-5xl md:text-7xl font-light italic text-[#C5A059]/20">{event.year}</span>
        <h3 className="font-heading text-2xl md:text-3xl italic mt-2 mb-3" style={{ color: '#E4E4E7' }}>{event.title}</h3>
        <p className="text-[#9C9CA5] text-sm md:text-base leading-relaxed font-body max-w-md">{event.description}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <CustomCursor />
      <Navbar />
      <PageHero
        title={aboutData.heroTitle}
        tagline="Our Story"
        description="From a Bangalore workshop to international recognition — the Argos journey."
      />

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">Mission</p>
              <h2 className="font-heading text-3xl md:text-4xl font-light italic mb-6" style={{ color: '#E4E4E7' }}>What We Stand For</h2>
              <p className="text-[#9C9CA5] text-base leading-relaxed font-body">{aboutData.mission}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">Vision</p>
              <h2 className="font-heading text-3xl md:text-4xl font-light italic mb-6" style={{ color: '#E4E4E7' }}>Where We're Going</h2>
              <p className="text-[#9C9CA5] text-base leading-relaxed font-body">{aboutData.vision}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-[#0A0A0C]">
        <div className="max-w-[800px] mx-auto px-6 md:px-12 text-center">
          <motion.p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            The Beginning
          </motion.p>
          <motion.p className="text-[#9C9CA5] text-lg leading-relaxed font-body" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {aboutData.story}
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <motion.p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              The Journey
            </motion.p>
            <motion.h2 className="font-heading text-4xl md:text-6xl font-light italic" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Milestones
            </motion.h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C5A059]/20 to-transparent" />
            {timelineEvents.map((event, i) => (
              <TimelineItem key={event.year} event={event} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-20 md:py-28 bg-[#0A0A0C]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <motion.p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Craftsmanship
            </motion.p>
            <motion.h2 className="font-heading text-4xl md:text-6xl font-light italic mb-6" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {aboutData.craftsmanship.title}
            </motion.h2>
            <motion.p className="text-[#9C9CA5] text-base max-w-2xl mx-auto font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              {aboutData.craftsmanship.description}
            </motion.p>
          </div>
          <div className="space-y-1">
            {aboutData.craftsmanship.steps.map((step, i) => (
              <motion.div
                key={step.label}
                className="flex items-start gap-6 py-6 border-b border-[#1A1A1D] last:border-0 group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="font-heading text-3xl font-light text-[#C5A059]/30 shrink-0 w-8 text-right">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4 className="font-heading text-xl italic mb-1 group-hover:text-[#C5A059] transition-colors" style={{ color: '#E4E4E7' }}>{step.label}</h4>
                  <p className="text-[#9C9CA5] text-sm font-body">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}