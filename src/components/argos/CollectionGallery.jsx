import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import watches from '@/lib/watchData';

function WatchCard({ watch, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={cardRef}
      className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glass-panel rounded-3xl overflow-hidden transition-all duration-500 group-hover:border-[#C5A059]/30">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-transparent to-[#0A0A0C]/40">
          <motion.img
            src={watch.image}
            alt={watch.name}
            className="w-full h-full object-cover transition-all duration-700"
            style={{
              filter: isHovered ? 'brightness(1.1) saturate(1.2)' : 'brightness(0.9) saturate(0.9)',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            }}
          />

          {/* Color aura on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${watch.accentColor}15 0%, transparent 70%)`,
              opacity: isHovered ? 1 : 0,
            }}
          />

          {/* Badge */}
          {watch.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-widest uppercase bg-[#C5A059]/20 text-[#C5A059] rounded-full border border-[#C5A059]/30 font-body">
              {watch.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="p-6">
          <p className="text-[#9C9CA5] text-[11px] tracking-wider uppercase mb-2 font-body">{watch.collection}</p>
          <h3 className="font-heading text-xl italic mb-3" style={{ color: '#E4E4E7' }}>
            {watch.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-heading text-2xl font-light" style={{ color: '#C5A059' }}>
              {watch.price}
            </span>
            {watch.originalPrice && (
              <span className="text-sm text-[#9C9CA5] line-through">{watch.originalPrice}</span>
            )}
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-5">
            {watch.features.slice(0, 2).map((f) => (
              <span key={f} className="text-[10px] px-2 py-1 bg-[#27272A]/50 text-[#9C9CA5] rounded-full font-body">
                {f}
              </span>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            className="flex items-center gap-2 text-[#C5A059] text-sm tracking-wider uppercase font-body group/btn"
            whileHover={{ gap: 8 }}
          >
            View Details
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CollectionGallery() {
  const [activeCollection, setActiveCollection] = useState('olympus');
  const collection = watches[activeCollection];

  return (
    <section id={activeCollection} className="relative py-24 md:py-32 bg-[#0A0A0C]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              The Collection
            </motion.p>
            <motion.h2
              className="font-heading text-3xl sm:text-4xl md:text-6xl font-light italic"
              style={{ color: '#E4E4E7' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {activeCollection === 'olympus' ? 'Olympus II' : 'Apollo III'}
            </motion.h2>
          </div>

          {/* Collection Toggle */}
          <div className="flex gap-2 bg-[#27272A]/30 rounded-full p-1">
            {['olympus', 'apollo'].map((col) => (
              <button
                key={col}
                onClick={() => setActiveCollection(col)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm tracking-wider uppercase font-body transition-all duration-300 ${
                  activeCollection === col
                    ? 'bg-[#C5A059]/20 text-[#C5A059]'
                    : 'text-[#9C9CA5] hover:text-[#E4E4E7]'
                }`}
                data-cursor-hover="true"
              >
                {col === 'olympus' ? 'Olympus II' : 'Apollo III'}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Scrollable Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCollection}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {collection.map((watch, i) => (
              <div key={watch.id} style={{ scrollSnapAlign: 'start' }}>
                <WatchCard watch={watch} index={i} />
              </div>
            ))}

            {/* View All Card */}
            <motion.div
              className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="glass-panel rounded-3xl w-full h-full min-h-[400px] flex flex-col items-center justify-center p-12 border-dashed border-[#C5A059]/10 hover:border-[#C5A059]/30 transition-all duration-500 group">
                <p className="text-[#9C9CA5] text-sm mb-6 font-body">View Full Collection</p>
                <motion.div
                  className="w-16 h-16 rounded-full border border-[#C5A059]/20 flex items-center justify-center group-hover:border-[#C5A059]/50 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <ChevronRight size={24} className="text-[#C5A059]" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}