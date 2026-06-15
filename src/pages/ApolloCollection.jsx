import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/argos/Navbar';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import watches, { collectionInfo } from '@/lib/watchData';

function ProductCard({ watch, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <Link to={`/product/${watch.slug}`}>
      <motion.div
        ref={ref}
        className="group cursor-pointer"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative overflow-hidden rounded-2xl aspect-square mb-5 bg-[#0A0A0C]">
          <img
            src={watch.image}
            alt={watch.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            style={{ filter: 'brightness(0.85)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {watch.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 text-[10px] tracking-widest uppercase bg-[#C5A059]/20 text-[#C5A059] rounded-full border border-[#C5A059]/30 font-body">
              {watch.badge}
            </span>
          )}
        </div>
        <p className="text-[#9C9CA5] text-[11px] tracking-wider uppercase mb-2 font-body">{watch.collection}</p>
        <h3 className="font-heading text-lg italic mb-2 group-hover:text-[#C5A059] transition-colors" style={{ color: '#E4E4E7' }}>{watch.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-xl font-light" style={{ color: '#C5A059' }}>{watch.price}</span>
          {watch.originalPrice && <span className="text-xs text-[#9C9CA5] line-through">{watch.originalPrice}</span>}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {watch.features.map((f) => (
            <span key={f} className="text-[10px] px-2 py-1 bg-[#1A1A1D]/60 text-[#9C9CA5] rounded-full font-body">{f}</span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}

export default function ApolloCollection() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const collection = watches.apollo;
  const info = collectionInfo.apollo;
  const filtered = filter === 'all' ? collection : collection.filter((w) => w.badge && w.badge.toLowerCase() === filter);

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <Navbar />
      <PageHero
        title={info.name}
        tagline={info.tagline}
        description={info.description}
        image={info.heroImage}
        breadcrumbs={[
          { label: 'Collections', to: '/collections' },
          { label: info.name },
        ]}
      />

      <section className="py-16 md:py-24 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="mb-8">
            <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-[#9C9CA5] text-sm font-body hover:text-[#C5A059] transition-colors">
              <ChevronLeft size={16} /> Back
            </button>
          </div>
          <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-2">
            {['all', 'popular', 'limited'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm tracking-wider uppercase font-body transition-all duration-300 shrink-0 ${
                  filter === f ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30' : 'text-[#9C9CA5] border border-[#3A3A3D] hover:border-[#C5A059]/30'
                }`}
              >
                {f === 'all' ? 'All Models' : f}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((watch, i) => (
                <ProductCard key={watch.id} watch={watch} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
}