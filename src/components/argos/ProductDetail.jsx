import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export default function ProductDetail() {
  const sectionRef = useRef(null);
  const [lumeOn, setLumeOn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 1, 0.5, 0]);
  const stageScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 1, 0.9, 0.8]);
  const watchRotation = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0C] min-h-screen"
      style={{
        background: lumeOn
          ? 'radial-gradient(ellipse at 50% 50%, #0a1628 0%, #020408 100%)'
          : '#0A0A0C',
        transition: 'background 1.5s ease',
      }}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Sticky 3D Watch Stage */}
          <motion.div
            className="sticky top-32 flex flex-col items-center"
            style={{ opacity: stageOpacity, scale: stageScale }}
          >
            <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
              {/* Rotating ring */}
              <motion.div
                className="absolute w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-full border border-[#C5A059]/10"
                style={{ rotate: watchRotation }}
              />

              {/* Watch Image */}
              <motion.div
                className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] z-10"
                animate={lumeOn ? { filter: 'brightness(0.3) hue-rotate(180deg)' } : { filter: 'brightness(1)' }}
                transition={{ duration: 1.5 }}
              >
                <img
                  src="https://www.argoswatch.in/cdn/shop/files/Apollo_III_-_Constellation_Blue_Silver.jpg?v=1768202599&width=1100"
                  alt="Apollo III Detail"
                  className="w-full h-full object-contain drop-shadow-[0_30px_60px_rgba(197,160,89,0.12)]"
                />

                {/* Lume glow overlay */}
                {lumeOn && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                      background: 'radial-gradient(circle at 50% 50%, rgba(100, 200, 255, 0.15) 0%, transparent 60%)',
                    }}
                  />
                )}
              </motion.div>

              {/* Lume dots effect */}
              {lumeOn && (
                <>
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    const r = 140;
                    return (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-cyan-300"
                        style={{
                          left: `calc(50% + ${r * Math.cos(angle)}px)`,
                          top: `calc(50% + ${r * Math.sin(angle)}px)`,
                          boxShadow: '0 0 12px rgba(100, 200, 255, 0.8), 0 0 24px rgba(100, 200, 255, 0.4)',
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      />
                    );
                  })}
                </>
              )}
            </div>

            {/* Lume Toggle */}
            <motion.button
              onClick={() => setLumeOn(!lumeOn)}
              className="mt-8 flex items-center gap-3 px-6 py-3 rounded-full bg-[#27272A]/30 border border-[#C5A059]/10 hover:border-[#C5A059]/30 text-[#E4E4E7] text-sm tracking-wider uppercase font-body transition-all duration-500"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-cursor-hover="true"
            >
              {lumeOn ? <Sun size={16} className="text-[#C5A059]" /> : <Moon size={16} className="text-[#C5A059]" />}
              {lumeOn ? ' Turn on the Lights' : 'See Lume Effect'}
            </motion.button>
          </motion.div>

          {/* Right: Scrolling Specs Narrative */}
          <div className="space-y-20 lg:pt-20">
            {/* Specs Intro */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">The Caliber</p>
              <h2 className="font-heading text-4xl md:text-5xl font-light italic mb-6" style={{ color: '#E4E4E7' }}>
                Every Detail
                <br />
                <span className="not-italic">Engineered to Perfection</span>
              </h2>
              <p className="text-[#9C9CA5] text-base leading-relaxed max-w-lg font-body">
                Each Argos timepiece undergoes 47 individual quality checks before leaving our atelier. From the brushed 316L steel case to the anti-reflective sapphire crystal — nothing is left to chance.
              </p>
            </motion.div>

            {/* Spec Cards */}
            {[
              { label: 'Case Material', value: '316L Stainless Steel', detail: 'Surgical-grade steel with brushed and polished finishes. Corrosion-resistant and hypoallergenic.' },
              { label: 'Case Diameter', value: '40mm', detail: 'The perfect balance of presence and comfort. Fits wrists from 6.2" to 8.4" with ease.' },
              { label: 'Movement', value: 'Miyota 82S0 Automatic', detail: '21 jewels, 21,600 bph, 42-hour power reserve. Open heart display reveals the oscillating balance wheel.' },
              { label: 'Crystal', value: 'K1 Sapphire Coated', detail: '9H hardness rating. Anti-reflective coating on both sides for clarity in all light conditions.' },
              { label: 'Water Resistance', value: '50 Meters (5 ATM)', detail: 'Screw-down crown with double gasket seal. Safe for swimming and daily submersion.' },
              { label: 'Strap System', value: 'Quick-Release', detail: 'Tool-free interchangeable system. Switch from steel to leather to suede in under 5 seconds.' },
            ].map((spec, i) => (
              <motion.div
                key={spec.label}
                className="border-t border-[#C5A059]/10 pt-8"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <p className="text-[#9C9CA5] text-xs tracking-wider uppercase mb-2 font-body">{spec.label}</p>
                <h4 className="font-heading text-2xl italic mb-3" style={{ color: '#E4E4E7' }}>{spec.value}</h4>
                <p className="text-[#9C9CA5]/70 text-sm leading-relaxed font-body">{spec.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}