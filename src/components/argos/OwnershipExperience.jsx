import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Wrench, Package, Sparkles, ArrowRight } from 'lucide-react';

const pillars = [
  { icon: Shield, title: 'Lifetime Warranty', desc: 'Every Argos mechanical movement is guaranteed for life. No fine print, no time limits — just a promise that lasts as long as you wear it.', stat: 'Lifetime' },
  { icon: Wrench, title: 'Expert Servicing', desc: 'Our watchmakers in Bangalore handle everything from regulation to full overhauls. Genuine parts, transparent pricing, and a 48-hour initial assessment.', stat: '< 10 days' },
  { icon: Package, title: 'Premium Unboxing', desc: 'Handcrafted wooden presentation box, magnetic closure, microfiber cloth, and a personalized note. The experience matches the timepiece.', stat: '5★' },
  { icon: Sparkles, title: 'Quality Assured', desc: '72-hour testing protocol. Accuracy, water resistance, and visual inspection — every watch earns its place before it reaches your wrist.', stat: '100%' },
];

function PillarCard({ pillar, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = pillar.icon;

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="border border-[#1A1A1D] rounded-2xl p-8 md:p-10 h-full transition-all duration-500 group-hover:border-[#C5A059]/20 group-hover:bg-[#0A0A0C]">
        <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center mb-6 group-hover:bg-[#C5A059]/20 transition-colors">
          <Icon size={22} className="text-[#C5A059]" />
        </div>
        <h3 className="font-heading text-xl md:text-2xl italic mb-3" style={{ color: '#E4E4E7' }}>{pillar.title}</h3>
        <p className="text-[#9C9CA5] text-sm leading-relaxed mb-6 font-body">{pillar.desc}</p>
        <span className="font-heading text-3xl font-light" style={{ color: '#C5A059' }}>{pillar.stat}</span>
      </div>
    </motion.div>
  );
}

export default function OwnershipExperience() {
  return (
    <section className="relative py-24 md:py-32 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.p
            className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Ownership
          </motion.p>
          <motion.h2
            className="font-heading text-4xl md:text-7xl font-light italic max-w-3xl mx-auto"
            style={{ color: '#E4E4E7' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            More Than a Watch.<br />A Lifetime Commitment.
          </motion.h2>
          <motion.p
            className="text-[#9C9CA5] text-base md:text-lg max-w-xl mx-auto mt-6 font-body"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            When you buy an Argos, you join a family. Our commitment doesn't end at the checkout — it begins there.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/ownership"
            className="inline-flex items-center gap-3 text-[#C5A059] text-sm tracking-wider uppercase font-body group"
          >
            Explore Ownership Experience
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}