import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { allWatches } from '@/lib/watchData';

function FeaturedCard({ watch, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link to={`/product/${watch.slug}`}>
      <motion.div
        ref={ref}
        className="group cursor-pointer"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden rounded-2xl aspect-square mb-5 bg-[#0A0A0C]">
          <motion.img
            src={watch.image}
            alt={watch.name}
            className="w-full h-full object-cover"
            style={{
              filter: isHovered ? 'brightness(1.1) saturate(1.2)' : 'brightness(0.85)',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
              transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
            style={{ background: `radial-gradient(circle at center, ${watch.accentColor}15 0%, transparent 70%)`, opacity: isHovered ? 1 : 0 }}
          />
          {watch.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-widest uppercase bg-[#C5A059]/20 text-[#C5A059] rounded-full border border-[#C5A059]/30 font-body">
              {watch.badge}
            </span>
          )}
        </div>
        <p className="text-[#9C9CA5] text-[11px] tracking-wider uppercase mb-2 font-body">{watch.collection}</p>
        <h3 className="font-heading text-lg md:text-xl italic mb-2" style={{ color: '#E4E4E7' }}>{watch.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-xl font-light" style={{ color: '#C5A059' }}>{watch.price}</span>
          {watch.originalPrice && <span className="text-xs text-[#9C9CA5] line-through">{watch.originalPrice}</span>}
        </div>
      </motion.div>
    </Link>
  );
}

export default function FeaturedWatches() {
  const featured = allWatches.filter((w) => w.badge === 'Bestseller' || w.badge === 'New' || w.badge === 'Popular');

  return (
    <section className="relative py-24 md:py-32 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Featured Timepieces
            </motion.p>
            <motion.h2
              className="font-heading text-3xl sm:text-4xl md:text-6xl font-light italic"
              style={{ color: '#E4E4E7' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Best Sellers & New Arrivals
            </motion.h2>
          </div>
          <Link
            to="/collections"
            className="flex items-center gap-2 text-[#C5A059] text-sm tracking-wider uppercase font-body group shrink-0"
          >
            View All Collections
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featured.slice(0, 4).map((watch, i) => (
            <FeaturedCard key={watch.id} watch={watch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}