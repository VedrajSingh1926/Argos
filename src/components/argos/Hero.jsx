import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springRotateX = useSpring(useTransform(mouseY, [-1, 1], [10, -10]), { stiffness: 50, damping: 20 });
  const springRotateY = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), { stiffness: 50, damping: 20 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.9]);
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
      className="relative min-h-screen flex items-center justify-center bg-[#050505]"
      style={{ opacity, scale, y }}
    >
      {/* Background Container */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Background Gradient Orbs */}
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

        {/* Floating Particles */}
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

      {/* Main Content Split Layout */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between py-24 lg:py-0 min-h-screen lg:min-h-0">
        
        {/* Text Content - Left Side */}
        <div className="w-full lg:w-1/2 text-center lg:text-left z-20 order-2 lg:order-1 mt-8 lg:mt-0 flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.p 
              className="text-[#C5A059] text-[10px] md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4 font-body"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              オリンパス 2 · O L Y M P U S  I I  ×  T O K Y O
            </motion.p>
            
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic tracking-tight mb-4 md:mb-6 leading-[1.1] overflow-hidden" style={{ color: '#E4E4E7' }}>
              <motion.span 
                className="inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                The Comeback
              </motion.span>
              <br className="hidden sm:block" />
              <motion.span 
                className="not-italic font-medium text-white sm:ml-0 ml-2 inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                Has a New Heart
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-[#9C9CA5] text-sm md:text-lg max-w-lg mx-auto lg:mx-0 mb-8 font-body leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Olympus II returns with a Miyota automatic movement, elevated dial details, and a stunning open heart design. This time, engineered for her too.
            </motion.p>

            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.a
                href="#olympus"
                className="relative overflow-hidden inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-transparent border border-[#C5A059]/40 text-[#C5A059] rounded-full text-[10px] sm:text-xs md:text-sm tracking-widest uppercase font-body transition-all duration-500 group"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(197,160,89,0.1)', borderColor: 'rgba(197,160,89,0.8)' }}
                whileTap={{ scale: 0.95 }}
                data-cursor-hover="true"
              >
                <span className="relative z-10">Explore Olympus II</span>
                <ChevronRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                {/* Hover gradient sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* 3D Watch Stage - Right Side */}
        <div className="w-full lg:w-1/2 flex justify-center z-10 order-1 lg:order-2">
          <motion.div
            className="relative flex flex-col items-center"
            style={{
              rotateX: springRotateX,
              rotateY: springRotateY,
            }}
          >
            {/* Interactive Backlight following mouse */}
            <motion.div 
              className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-[#C5A059]/30 blur-[100px] pointer-events-none"
              style={{
                x: useTransform(mouseX, [-1, 1], [-60, 60]),
                y: useTransform(mouseY, [-1, 1], [-60, 60]),
              }}
            />

            {/* Decorative Rings */}
            <motion.div
              className="absolute w-[200px] h-[200px] sm:w-[320px] sm:h-[320px] lg:w-[480px] lg:h-[480px] rounded-full border border-[#C5A059]/20 shadow-[0_0_50px_rgba(197,160,89,0.1)_inset]"
              animate={{ rotate: 360, scale: [1, 1.02, 1] }}
              transition={{ 
                rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }}
            />
            <motion.div
              className="absolute w-[170px] h-[170px] sm:w-[280px] sm:h-[280px] lg:w-[420px] lg:h-[420px] rounded-full border border-[#C5A059]/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            />

            {/* Watch Image with Floating Animation */}
            <motion.div
              className="relative w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] lg:w-[480px] lg:h-[480px] flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [0, -15, 0] 
              }}
              transition={{ 
                scale: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
                opacity: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }
              }}
            >
              <motion.div 
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#C5A059]/30 to-[#C5A059]/5 blur-[60px]" 
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [0.9, 1.1, 0.9]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.img
                src="https://www.argoswatch.in/cdn/shop/files/1_18_69202f08-1c9d-4fcd-ada1-3dfbfa82aed7.webp?v=1778832505&width=1100"
                alt="Argos Olympus II"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_40px_80px_rgba(197,160,89,0.35)]"
                style={{
                  filter: `brightness(${1 + scrollProgress * 0.15}) saturate(${1 + scrollProgress * 0.1})`,
                }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              />
            </motion.div>

            {/* Gear Elements */}
            <motion.div
              className="absolute w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 opacity-20"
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
              className="absolute w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 opacity-15"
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
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3 z-30"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="text-[9px] sm:text-[10px] tracking-[0.4em] uppercase text-[#9C9CA5]">Scroll</span>
        <motion.div
          className="w-[1px] h-10 sm:h-12 bg-gradient-to-b from-[#C5A059] to-transparent origin-top"
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.section>
  );
}