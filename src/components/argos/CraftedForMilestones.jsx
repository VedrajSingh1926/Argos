import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const milestones = [
  { title: 'The First Promotion', desc: 'When hard work is acknowledged. A watch that says you\'ve arrived.', image: 'https://www.argoswatch.in/cdn/shop/files/Apollo_III_-_Constellation_Blue_Silver.jpg?v=1768202599&width=1100' },
  { title: 'The Wedding Day', desc: 'A timepiece that witnesses the moment two lives become one. Passed down as an heirloom.', image: 'https://www.argoswatch.in/cdn/shop/files/1_18_69202f08-1c9d-4fcd-ada1-3dfbfa82aed7.webp?v=1778832505&width=1100' },
  { title: 'The Leap of Faith', desc: 'When you quit the job, start the company, and bet on yourself. A watch for the brave.', image: 'https://www.argoswatch.in/cdn/shop/files/Apollo_III_-_Onyx_Black_Silver.webp?v=1773467681&width=1100' },
];

function MilestoneCard({ item, index, total }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16 py-16 md:py-24 group"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`w-full md:w-1/2 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            style={{ filter: 'brightness(0.7)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
        </div>
      </div>
      <div className={`w-full md:w-1/2 text-center md:text-left px-4 sm:px-0 ${index % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
        <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3 md:mb-4 font-body">Milestone</p>
        <h3 className="font-heading text-2xl sm:text-3xl md:text-5xl font-light italic mb-3 md:mb-4" style={{ color: '#E4E4E7' }}>{item.title}</h3>
        <p className="text-[#9C9CA5] text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0 font-body">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function CraftedForMilestones() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 0.98, 0.98, 1]);

  return (
    <section ref={sectionRef} className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: bgOpacity }}>
        <div className="absolute inset-0 bg-[#050505]" />
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.p
            className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Crafted for Life
          </motion.p>
          <motion.h2
            className="font-heading text-4xl md:text-7xl font-light italic max-w-3xl mx-auto"
            style={{ color: '#E4E4E7' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Mark the Moments<br />That Define You
          </motion.h2>
          <motion.p
            className="text-[#9C9CA5] text-base md:text-lg max-w-xl mx-auto mt-6 font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            A mechanical watch isn't a tool — it's a companion. It marks the milestones that shape a life.
          </motion.p>
        </div>

        {milestones.map((item, i) => (
          <MilestoneCard key={item.title} item={item} index={i} total={milestones.length} />
        ))}
      </div>
    </section>
  );
}