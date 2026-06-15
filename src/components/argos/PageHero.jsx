import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function PageHero({ title, tagline, description, image = null, breadcrumbs = null, children = null }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[60vh] md:min-h-[70vh] flex items-center bg-[#050505] overflow-hidden">
      {image && (
        <motion.div className="absolute inset-0" style={{ y, scale: useTransform(scrollYProgress, [0, 1], [1, 1.1]), opacity }}>
          <img src={image} alt={title} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/30 to-[#050505]" />
        </motion.div>
      )}

      <motion.div 
        className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-20 md:py-32 w-full"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
        }}
      >
        {breadcrumbs && (
          <motion.div
            className="flex items-center gap-2 text-xs tracking-wider uppercase text-[#9C9CA5] mb-8 font-body"
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#C5A059] transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-[#C5A059]">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <span className="text-[#3A3A3D]">/</span>}
              </span>
            ))}
          </motion.div>
        )}

        {tagline && (
          <motion.p
            className="text-[#C5A059] text-xs md:text-sm tracking-[0.3em] uppercase mb-6 font-body"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          >
            {tagline}
          </motion.p>
        )}

        <motion.h1
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-light italic max-w-4xl"
          style={{ color: '#E4E4E7' }}
          variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            className="text-[#9C9CA5] text-base md:text-lg max-w-2xl mt-6 font-body leading-relaxed"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          >
            {description}
          </motion.p>
        )}

        <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } }}>
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}