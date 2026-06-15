import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Navbar from '@/components/argos/Navbar';
import CustomCursor from '@/components/argos/CustomCursor';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import { collectionInfo } from '@/lib/watchData';

const collections = [
  {
    key: 'olympus',
    ...collectionInfo.olympus,
    route: '/collections/olympus',
    accent: '#C5A059',
    gradient: 'from-[#C5A059]/20',
  },
  {
    key: 'apollo',
    ...collectionInfo.apollo,
    route: '/collections/apollo',
    accent: '#3B82F6',
    gradient: 'from-[#3B82F6]/20',
  },
];

function CollectionCard({ collection, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={collection.route} className="block group">
        <div className="relative overflow-hidden rounded-3xl bg-[#0A0A0C] border border-[#1A1A1D] transition-all duration-700 group-hover:border-[#C5A059]/20">
          <div className="relative aspect-[16/7] overflow-hidden">
            <img
              src={collection.heroImage}
              alt={collection.name}
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
              style={{ filter: 'brightness(0.6)' }}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${collection.gradient} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3 font-body">{collection.tagline}</p>
              <h2 className="font-heading text-4xl md:text-6xl font-light italic mb-4" style={{ color: '#E4E4E7' }}>
                {collection.name}
              </h2>
              <p className="text-[#9C9CA5] text-base max-w-2xl mb-6 font-body leading-relaxed">
                {collection.description}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {collection.specs.map((spec) => (
                  <span key={spec} className="px-4 py-2 text-xs bg-[#1A1A1D]/80 text-[#9C9CA5] rounded-full border border-[#3A3A3D]/30 font-body backdrop-blur-sm">
                    {spec}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-[#C5A059] text-sm tracking-wider uppercase font-body">
                Explore {collection.name}
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Collections() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <CustomCursor />
      <Navbar />
      <PageHero
        title="The Collections"
        tagline="Discover"
        description="Two distinct collections, one philosophy — premium mechanical watchmaking without compromise."
      />

      <section className="py-16 md:py-24 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-12">
          {collections.map((col, i) => (
            <CollectionCard key={col.key} collection={col} index={i} />
          ))}
        </div>
      </section>

      {/* Future Collection */}
      <section className="py-16 md:py-24 bg-[#0A0A0C]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            className="border border-dashed border-[#3A3A3D] rounded-3xl p-16 md:p-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center mx-auto mb-6">
              <Clock size={24} className="text-[#9C9CA5]" />
            </div>
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body">Coming Soon</p>
            <h3 className="font-heading text-3xl md:text-5xl font-light italic mb-4" style={{ color: '#E4E4E7' }}>
              The Next Chapter
            </h3>
            <p className="text-[#9C9CA5] text-base max-w-md mx-auto font-body">
              A new collection is taking shape in our Bangalore workshop. Sign up for early access.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}