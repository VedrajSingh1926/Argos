import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Wrench, Package, Sparkles, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/argos/Navbar';
import CustomCursor from '@/components/argos/CustomCursor';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import { ownershipData, faqData } from '@/lib/watchData';

const icons = { warranty: Shield, quality: Sparkles, servicing: Wrench, packaging: Package };

function PillarSection({ data, icon: Icon, reversed }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 py-16 md:py-24 ${reversed ? 'md:flex-row-reverse' : ''}`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="md:w-1/2 flex justify-center">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border border-[#C5A059]/20 flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.08) 0%, transparent 70%)' }}>
          <Icon size={48} className="text-[#C5A059]" />
        </div>
      </div>
      <div className="md:w-1/2 text-center md:text-left">
        <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">Ownership</p>
        <h3 className="font-heading text-3xl md:text-5xl font-light italic mb-6" style={{ color: '#E4E4E7' }}>{data.title}</h3>
        <p className="text-[#9C9CA5] text-base leading-relaxed mb-6 font-body">{data.description}</p>
        <ul className="space-y-2">
          {data.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-[#9C9CA5] font-body justify-center md:justify-start">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" /> {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function FaqItem({ item, isOpen, toggle }) {
  return (
    <div className="border-b border-[#1A1A1D] last:border-0">
      <button onClick={toggle} className="w-full flex items-center justify-between py-5 text-left font-body">
        <span className="text-base pr-4" style={{ color: '#E4E4E7' }}>{item.question}</span>
        {isOpen ? <ChevronUp size={18} className="text-[#C5A059] shrink-0" /> : <ChevronDown size={18} className="text-[#9C9CA5] shrink-0" />}
      </button>
      <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} className="overflow-hidden">
        <p className="text-[#9C9CA5] text-sm leading-relaxed pb-5 font-body">{item.answer}</p>
      </motion.div>
    </div>
  );
}

export default function Ownership() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <CustomCursor />
      <Navbar />
      <PageHero
        title="Ownership Experience"
        tagline="Beyond the Purchase"
        description="Owning an Argos is the beginning of a relationship. Lifetime warranty, expert servicing, and premium support — for life."
      />

      <section className="py-8 md:py-12 bg-[#050505]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          {Object.entries(ownershipData).map(([key, data], i) => (
            <PillarSection key={key} data={data} icon={icons[key]} reversed={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-16 md:py-24 bg-[#0A0A0C] text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <motion.h2 className="font-heading text-3xl md:text-5xl font-light italic mb-6" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Need Support?
          </motion.h2>
          <motion.p className="text-[#9C9CA5] text-base mb-8 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            Our team is here to help — from warranty claims to strap advice.
          </motion.p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-[#C5A059] text-sm tracking-wider uppercase font-body group">
            Contact Support <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-[#050505]">
        <div className="max-w-[800px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <motion.p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              FAQ
            </motion.p>
            <motion.h2 className="font-heading text-4xl md:text-6xl font-light italic" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Common Questions
            </motion.h2>
          </div>
          <div>
            {faqData.map((item, i) => (
              <FaqItem key={i} item={item} isOpen={openFaq === i} toggle={() => setOpenFaq(openFaq === i ? null : i)} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}