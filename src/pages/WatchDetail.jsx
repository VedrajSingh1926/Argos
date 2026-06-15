import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, ChevronLeft, Shield, Wrench, Package, Sparkles, ZoomIn } from 'lucide-react';
import Navbar from '@/components/argos/Navbar';
import Footer from '@/components/argos/Footer';
import { getWatchBySlug, allWatches } from '@/lib/watchData';
import { useCart } from '@/lib/CartContext';

const specLabels = {
  movement: 'Movement',
  caseSize: 'Case Size',
  waterResistance: 'Water Resistance',
  crystal: 'Crystal',
  dial: 'Dial',
  strap: 'Strap',
};

function SpecCard({ label, value }) {
  return (
    <div className="border border-[#1A1A1D] rounded-xl p-5 hover:border-[#C5A059]/20 transition-all duration-300">
      <p className="text-[#9C9CA5] text-xs tracking-wider uppercase mb-1 font-body">{label}</p>
      <p className="font-heading text-lg italic" style={{ color: '#E4E4E7' }}>{value}</p>
    </div>
  );
}

function RelatedCard({ watch }) {
  return (
    <Link to={`/product/${watch.slug}`} className="block group">
      <div className="relative overflow-hidden rounded-2xl aspect-square mb-4 bg-[#0A0A0C]">
        <img src={watch.image} alt={watch.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" style={{ filter: 'brightness(0.8)' }} />
      </div>
      <p className="text-[#9C9CA5] text-[10px] tracking-wider uppercase mb-1 font-body">{watch.collection}</p>
      <h4 className="font-heading text-sm italic mb-2 group-hover:text-[#C5A059] transition-colors" style={{ color: '#E4E4E7' }}>{watch.name}</h4>
      <span className="font-heading text-base font-light" style={{ color: '#C5A059' }}>{watch.price}</span>
    </Link>
  );
}

export default function WatchDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const watch = getWatchBySlug(slug);
  const { addToCart } = useCart();
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const imageScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.3]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height });
  };

  if (!watch) {
    return (
      <div className="bg-[#050505] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">404</p>
          <h1 className="font-heading text-4xl italic mb-6" style={{ color: '#E4E4E7' }}>Watch Not Found</h1>
          <Link to="/collections" className="text-[#C5A059] text-sm tracking-wider uppercase font-body hover:underline">Browse Collections</Link>
        </div>
      </div>
    );
  }

  const related = allWatches.filter((w) => w.collection === watch.collection && w.id !== watch.id).slice(0, 3);

  return (
    <div ref={containerRef} className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <Navbar />

      {/* Sticky Watch Viewer */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div className="absolute inset-0 flex items-center justify-center" style={{ opacity: imageOpacity }}>
          <motion.div
            className="relative w-full max-w-[600px] mx-auto px-6 cursor-zoom-in"
            style={{ scale: imageScale }}
            onMouseMove={handleMouseMove}
            onClick={() => setZoomed(!zoomed)}
          >
            <div className="relative overflow-hidden rounded-3xl" style={zoomed ? { transform: `scale(1.8)`, transformOrigin: `${mousePos.x * 100}% ${mousePos.y * 100}%`, transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' } : {}}>
              <img src={watch.image} alt={watch.name} className="w-full" style={{ filter: 'brightness(0.95)' }} />
            </div>
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050505]/60 backdrop-blur-sm border border-[#C5A059]/20 flex items-center justify-center">
              <ZoomIn size={16} className="text-[#C5A059]" />
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: `radial-gradient(circle, ${watch.accentColor}08 0%, transparent 60%)` }} />
        </div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center" initial={{ opacity: 1 }} style={{ opacity: scrollIndicatorOpacity }}>
          <p className="text-[#9C9CA5] text-xs tracking-[0.3em] uppercase mb-2 font-body">Scroll</p>
          <div className="w-px h-12 bg-gradient-to-b from-[#C5A059]/50 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Product Info */}
      <section className="relative py-12 md:py-24 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-20">
            <div className="lg:w-1/2 lg:sticky lg:top-24 lg:self-start">
              <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-[#9C9CA5] text-sm mb-6 md:mb-8 font-body hover:text-[#C5A059] transition-colors">
                <ChevronLeft size={16} /> Back
              </button>
              <motion.p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3 md:mb-4 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                {watch.collection}
              </motion.p>
              <motion.h1 className="font-heading text-3xl sm:text-4xl md:text-6xl font-light italic mb-4 md:mb-6" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                {watch.name}
              </motion.h1>
              <motion.div className="flex items-baseline gap-4 mb-6 md:mb-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <span className="font-heading text-3xl sm:text-4xl font-light" style={{ color: '#C5A059' }}>{watch.price}</span>
                {watch.originalPrice && <span className="text-lg text-[#9C9CA5] line-through">{watch.originalPrice}</span>}
                {watch.badge && (
                  <span className="px-3 py-1 text-[10px] tracking-wider uppercase bg-[#C5A059]/20 text-[#C5A059] rounded-full border border-[#C5A059]/30 font-body">{watch.badge}</span>
                )}
              </motion.div>

              <motion.div className="space-y-3 mb-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                {watch.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-[#9C9CA5] font-body">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" /> {f}
                  </div>
                ))}
              </motion.div>

              <motion.div className="flex flex-col sm:flex-row gap-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <button 
                  onClick={() => addToCart(watch)}
                  className="px-6 sm:px-8 py-3 bg-[#C5A059] text-[#050505] text-xs sm:text-sm tracking-wider uppercase rounded-full font-body hover:bg-[#D4B36A] transition-colors"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={() => {
                    addToCart(watch);
                    navigate('/checkout');
                  }}
                  className="px-6 sm:px-8 py-3 border border-[#C5A059]/30 text-[#C5A059] text-xs sm:text-sm tracking-wider uppercase rounded-full font-body hover:bg-[#C5A059]/10 transition-colors"
                >
                  Buy Now
                </button>
              </motion.div>
            </div>

            <div className="lg:w-1/2">
              <motion.h2 className="font-heading text-2xl md:text-3xl italic mb-6" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Why This Watch Exists
              </motion.h2>
              <motion.p className="text-[#9C9CA5] text-base leading-relaxed mb-12 font-body" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                {watch.story}
              </motion.p>

              <motion.h2 className="font-heading text-2xl md:text-3xl italic mb-6" style={{ color: '#E4E4E7' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Technical Specifications
              </motion.h2>
              <motion.div className="grid grid-cols-2 gap-4 mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                {Object.entries(specLabels).map(([key, label]) => (
                  <SpecCard key={key} label={label} value={watch[key]} />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Ownership Strip */}
      <section className="py-16 md:py-20 bg-[#0A0A0C] border-y border-[#1A1A1D]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Shield, label: 'Lifetime Warranty' },
              { icon: Wrench, label: 'Expert Servicing' },
              { icon: Package, label: 'Premium Packaging' },
              { icon: Sparkles, label: 'Quality Assured' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3">
                <Icon size={22} className="text-[#C5A059]" />
                <span className="text-xs text-[#9C9CA5] tracking-wider uppercase font-body">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 md:py-24 bg-[#050505]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">You May Also Like</p>
                <h2 className="font-heading text-3xl md:text-5xl font-light italic" style={{ color: '#E4E4E7' }}>Related Timepieces</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {related.map((w) => (
                <RelatedCard key={w.id} watch={w} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}