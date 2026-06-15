import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springRotateX = useSpring(useTransform(mouseY, [-1, 1], [15, -15]), { stiffness: 60, damping: 20 });
  const springRotateY = useSpring(useTransform(mouseX, [-1, 1], [-15, 15]), { stiffness: 60, damping: 20 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.85]);
  const y = useTransform(scrollY, [0, 600], [0, 100]);

  useEffect(() => {
    const handleMouse = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 2 - 1;
      const y = -(clientY / window.innerHeight) * 2 + 1;
      mouseX.set(x);
      mouseY.set(y);
    };
    const handleScroll = () => {
      setScrollProgress(Math.min(window.scrollY / 600, 1));
    };
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0C]"
      style={{ opacity, scale, y }}
    >
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[150px] transition-all duration-1000"
          style={{
            background: `radial-gradient(circle, rgba(197,160,89,${0.08 + scrollProgress * 0.04}) 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[150px]"
          style={{
            background: `radial-gradient(circle, rgba(100,140,200,${0.05 + scrollProgress * 0.03}) 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#C5A059]/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* 3D Watch Stage */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
        }}
      >
        {/* Decorative Ring */}
        <motion.div
          className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[500px] md:h-[500px] rounded-full border border-[#C5A059]/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute w-[190px] h-[190px] sm:w-[240px] sm:h-[240px] md:w-[440px] md:h-[440px] rounded-full border border-[#C5A059]/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        />

        {/* Watch Image */}
        <motion.div
          className="relative w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] md:w-[380px] md:h-[380px] flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#C5A059]/5 to-transparent blur-3xl" />
          <img
            src="https://www.argoswatch.in/cdn/shop/files/1_18_69202f08-1c9d-4fcd-ada1-3dfbfa82aed7.webp?v=1778832505&width=1100"
            alt="Argos Olympus II"
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_30px_60px_rgba(197,160,89,0.15)]"
            style={{
              filter: `brightness(${1 + scrollProgress * 0.15}) saturate(${1 + scrollProgress * 0.1})`,
            }}
          />
        </motion.div>

        {/* Gear Elements */}
        <motion.div
          className="absolute w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 opacity-20"
          style={{ top: '10%', left: '-5%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#C5A059" strokeWidth="1" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#C5A059" strokeWidth="0.5" />
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={50 + 35 * Math.cos(angle)}
                  y1={50 + 35 * Math.sin(angle)}
                  x2={50 + 48 * Math.cos(angle)}
                  y2={50 + 48 * Math.sin(angle)}
                  stroke="#C5A059"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>
        </motion.div>
        <motion.div
          className="absolute w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 opacity-15"
          style={{ bottom: '15%', right: '-3%' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#C5A059" strokeWidth="1" />
            {[...Array(6)].map((_, i) => {
              const angle = (i * 60 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={50 + 35 * Math.cos(angle)}
                  y1={50 + 35 * Math.sin(angle)}
                  x2={50 + 48 * Math.cos(angle)}
                  y2={50 + 48 * Math.sin(angle)}
                  stroke="#C5A059"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>
        </motion.div>
      </motion.div>

      {/* Text Content */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8 sm:pb-12 md:pb-16 px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[#C5A059] text-[10px] md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4 font-body">
            オリンパス 2 · O L Y M P U S  I I  ×  T O K Y O
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic tracking-tight mb-3 md:mb-4 leading-tight" style={{ color: '#E4E4E7' }}>
            The Comeback
            <br />
            <span className="not-italic font-medium">Has a New Heart</span>
          </h1>
          <p className="text-[#9C9CA5] text-xs md:text-lg max-w-xl mx-auto mb-6 md:mb-8 px-4 font-body leading-relaxed">
            Olympus II returns with Miyota movement, elevated details, and an open heart design.
            This time, designed for her too.
          </p>

          <motion.a
            href="#olympus"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-3.5 border border-[#C5A059]/40 text-[#C5A059] hover:bg-[#C5A059]/10 rounded-full text-xs sm:text-sm tracking-wider uppercase font-body transition-all duration-500 group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            data-cursor-hover="true"
          >
            Explore Olympus II
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9C9CA5]">Scroll</span>
          <motion.div
            className="w-[1px] h-10 bg-gradient-to-b from-[#C5A059]/50 to-transparent"
            animate={{ scaleY: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}