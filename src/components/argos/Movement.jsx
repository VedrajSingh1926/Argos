import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    id: 'crystal',
    title: 'Sapphire Crystal',
    subtitle: 'K1 Sapphire-Coated',
    description: 'K1 sapphire-coated crystal with anti-reflective treatment. Nine on the Mohs hardness scale — virtually impervious to scratches, ensuring your dial remains pristine through years of daily wear.',
    stat: '9 Mohs',
    statLabel: 'Hardness Rating',
    position: 'tl',
    color: '#8BB8E0',
  },
  {
    id: 'movement',
    title: 'Automatic Movement',
    subtitle: 'Miyota 82S0 Caliber',
    description: 'Powered by the legendary Miyota 82S0 automatic caliber — 21,600 vibrations per hour, 21 jewels, and a 42-hour power reserve. The exposed balance wheel beats at the heart of every Argos timepiece.',
    stat: '21,600 bph',
    statLabel: 'Beat Rate',
    position: 'tr',
    color: '#D4A853',
  },
  {
    id: 'warranty',
    title: 'Lifetime Warranty',
    subtitle: 'On Movement',
    description: 'Every Argos watch carries a lifetime warranty on its mechanical movement. We stand behind our engineering with free repairs and maintenance — a promise that lasts as long as you wear it.',
    stat: 'Lifetime',
    statLabel: 'Coverage',
    position: 'bl',
    color: '#C5A059',
  },
  {
    id: 'steel',
    title: '316L Stainless Steel',
    subtitle: 'Surgical-Grade Material',
    description: 'Every Argos case is machined from solid 316L stainless steel — the same grade used in surgical instruments. Exceptionally corrosion-resistant, hypoallergenic, and built to age gracefully.',
    stat: '316L',
    statLabel: 'Steel Grade',
    position: 'br',
    color: '#A0A0B0',
  },
];

function CalloutPanel({ feature, index, isActive, isInView, onHover, onLeave }) {
  const delay = index * 0.15;
  const isLeft = feature.position === 'tl' || feature.position === 'bl';
  const isTop = feature.position === 'tl' || feature.position === 'tr';

  return (
    <motion.div
      className="w-full md:w-[300px] lg:w-[320px]"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.4 + delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="relative p-5 md:p-6 rounded-2xl transition-all duration-500 cursor-pointer"
        onMouseEnter={onHover}
        whileHover={{ scale: 1.03 }}
        animate={{
          backgroundColor: isActive ? 'rgba(197,160,89,0.08)' : 'rgba(12,12,16,0.4)',
          borderColor: isActive ? 'rgba(197,160,89,0.35)' : 'rgba(26,26,29,0.4)',
          opacity: isActive ? 1 : 0.6,
        }}
        style={{ border: '1px solid', backdropFilter: 'blur(8px)' }}
      >
        {/* Connector dot */}
        <div className="hidden md:block absolute w-2.5 h-2.5 rounded-full transition-all duration-500"
          style={{
            backgroundColor: isActive ? '#C5A059' : 'rgba(255,255,255,0.1)',
            boxShadow: isActive ? '0 0 8px rgba(197,160,89,0.6)' : 'none',
            right: isLeft ? '-5px' : 'auto',
            left: !isLeft ? '-5px' : 'auto',
            top: isTop ? '50%' : 'auto',
            bottom: !isTop ? '50%' : 'auto',
            transform: 'translateY(-50%)',
          }}
        />

        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-2 h-2 rounded-full shrink-0 transition-shadow duration-700"
            style={{
              backgroundColor: feature.color,
              boxShadow: isActive ? `0 0 10px ${feature.color}80` : 'none',
            }}
          />
          <div>
            <h3 className="font-heading text-lg md:text-xl italic text-[#E4E4E7] leading-tight">
              {feature.title}
            </h3>
            <p className="text-[11px] tracking-[0.15em] uppercase text-[#9C9CA5] font-body">
              {feature.subtitle}
            </p>
          </div>
        </div>

        <p className="text-[#9C9CA5] text-xs md:text-sm leading-relaxed mb-4 font-body">
          {feature.description}
        </p>

        <div className="flex items-baseline gap-2 pt-3 border-t border-[#ffffff08]">
          <span className="font-heading text-2xl md:text-3xl font-light text-[#C5A059]">
            {feature.stat}
          </span>
          <span className="text-[10px] tracking-wider uppercase text-[#9C9CA5] font-body">
            {feature.statLabel}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Movement() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const watchRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-100px' });
  const watchInView = useInView(watchRef, { once: true, margin: '-80px' });
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e) => {
    if (!watchRef.current) return;
    const rect = watchRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
    setSpotPos((prev) => ({ x: prev.x + (x - prev.x) * 0.08, y: prev.y + (y - prev.y) * 0.08 }));
  }, []);

  return (
    <section
      id="movement"
      ref={sectionRef}
      className="relative bg-[#050505] py-20 md:py-32 overflow-hidden min-h-screen md:min-h-[120vh]"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #C5A059 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-5 font-body">
              Precision Engineering
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light italic leading-tight max-w-3xl mx-auto text-[#E4E4E7]">
              Without Compromise
            </h2>
            <p className="text-[#9C9CA5] text-sm md:text-base max-w-xl mx-auto mt-5 font-body leading-relaxed">
              Every Argos timepiece is built around four pillars of excellence.
              Explore the architecture that sets us apart.
            </p>
          </motion.div>
        </div>

        {/* Exploded Watch Centerpiece */}
        <div className="relative flex flex-col md:block">
          {/* Mobile: watch first, panels stacked */}
          <div
            ref={watchRef}
            className="relative flex items-center justify-center mb-10 md:mb-0 md:absolute md:inset-0 md:flex md:items-center md:justify-center md:pointer-events-none"
            onMouseMove={handleMouseMove}
          >
            <motion.div
              className="relative w-full max-w-[380px] sm:max-w-[440px] md:max-w-[500px] mx-auto md:pointer-events-auto"
              initial={{ opacity: 0, y: 60 }}
              animate={watchInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transform: `perspective(1000px) rotateY(${(mousePos.x - 50) * 0.08}deg) rotateX(${-(mousePos.y - 50) * 0.08}deg)`,
              }}
            >
              {/* Spotlight behind watch */}
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-700"
                style={{
                  background: `radial-gradient(ellipse at ${spotPos.x}% ${spotPos.y}%, rgba(197,160,89,0.12) 0%, transparent 60%)`,
                }}
              />

              {/* Radial glow */}
              <div className="absolute -inset-[30%] pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(197,160,89,0.06) 0%, transparent 65%)',
                }}
              />

              {/* Floating animation wrapper */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src="/watch-exploded.jpg"
                  alt="Argos Apollo III — Exploded View"
                  className="w-full h-auto object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
                />
              </motion.div>

              {/* Light reflections */}
              <div className="absolute top-[10%] left-[15%] w-[30%] h-[2%] pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)',
                  transform: 'rotate(-8deg)',
                }}
              />
              <div className="absolute top-[25%] right-[12%] w-[20%] h-[1.5%] pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.06), transparent)',
                  transform: 'rotate(4deg)',
                }}
              />
            </motion.div>
          </div>

          {/* Callout Panels — Desktop: positioned around watch; Mobile: stacked */}
          <div className="relative md:h-[700px] lg:h-[750px]">
            {/* SVG connector lines — Desktop only */}
            <svg
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-20"
              viewBox="0 0 1000 700"
              preserveAspectRatio="xMidYMid meet"
            >
              {features.map((feature, i) => {
                const centerX = 500;
                const centerY = 350;
                let startX, startY;
                const endX = centerX;
                const endY = centerY + (feature.position === 'tl' || feature.position === 'tr' ? -20 : 20);

                if (feature.position === 'tl') { startX = 280; startY = 110; }
                else if (feature.position === 'tr') { startX = 720; startY = 110; }
                else if (feature.position === 'br') { startX = 720; startY = 590; }
                else { startX = 280; startY = 590; }

                const cp1x = feature.position === 'tl' || feature.position === 'bl' ? startX + 80 : startX - 80;
                const cp1y = feature.position === 'tl' || feature.position === 'tr' ? startY + 100 : startY - 100;
                const cp2x = feature.position === 'tl' || feature.position === 'bl' ? endX - 120 : endX + 120;
                const cp2y = feature.position === 'tl' || feature.position === 'tr' ? endY + 40 : endY - 40;

                const d = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`;

                return (
                  <g key={feature.id}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={hoveredIndex === i ? feature.color : 'rgba(255,255,255,0.06)'}
                      strokeWidth={hoveredIndex === i ? 1.5 : 0.8}
                      strokeDasharray={hoveredIndex === i ? '0' : '4 6'}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={watchInView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 1.5, delay: 0.6 + i * 0.2, ease: "easeInOut" }}
                      style={{ transition: 'stroke 0.8s, stroke-width 0.8s' }}
                    />
                    <motion.circle
                      cx={endX}
                      cy={endY}
                      r={hoveredIndex === i ? 4 : 2.5}
                      fill={hoveredIndex === i ? feature.color : 'rgba(255,255,255,0.15)'}
                      initial={{ scale: 0 }}
                      animate={watchInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.8 + i * 0.2 }}
                      style={{
                        filter: hoveredIndex === i ? `drop-shadow(0 0 8px ${feature.color}90)` : 'none',
                        transition: 'filter 0.8s, fill 0.8s, r 0.8s',
                      }}
                    />
                    <motion.circle
                      cx={startX}
                      cy={startY}
                      r={hoveredIndex === i ? 5 : 3}
                      fill={hoveredIndex === i ? feature.color : 'rgba(255,255,255,0.1)'}
                      initial={{ scale: 0 }}
                      animate={watchInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.2 }}
                      style={{
                        filter: hoveredIndex === i ? `drop-shadow(0 0 10px ${feature.color}90)` : 'none',
                        transition: 'filter 0.8s, fill 0.8s, r 0.8s',
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Panels */}
            <div className="flex flex-col md:grid md:grid-cols-2 md:grid-rows-2 gap-4 md:gap-0 md:absolute md:inset-0 md:pointer-events-none">
              {features.map((feature, i) => (
                <div key={feature.id} className="md:pointer-events-auto flex" style={{
                  justifyContent: feature.position === 'tr' || feature.position === 'br' ? 'flex-end' : 'flex-start',
                  alignItems: feature.position === 'tl' || feature.position === 'tr' ? 'flex-start' : 'flex-end',
                }}>
                  <CalloutPanel
                    feature={feature}
                    index={i}
                    isActive={hoveredIndex === i}
                    isInView={watchInView}
                    onHover={() => setHoveredIndex(i)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-12 md:mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-[#9C9CA5] text-sm mb-4 font-body">
            Every component engineered to exceed expectations
          </p>
          <a
            href="/collections"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#C5A059]/30 text-[#C5A059] text-sm tracking-wider uppercase rounded-full font-body hover:bg-[#C5A059]/10 transition-all duration-300 group"
            data-cursor-hover="true"
          >
            Explore the Collections
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}