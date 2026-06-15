import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import Navbar from '@/components/argos/Navbar';
import CustomCursor from '@/components/argos/CustomCursor';
import Footer from '@/components/argos/Footer';
import PageHero from '@/components/argos/PageHero';
import { stories } from '@/lib/watchData';

const categories = ['All', 'Watchmaking', 'Engineering', 'Brand Stories', 'Buying Guides'];

function StoryCard({ story, index, featured }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.article
      ref={ref}
      className={`group cursor-pointer ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`relative overflow-hidden rounded-2xl ${featured ? 'aspect-[16/7]' : 'aspect-[4/3]'} mb-5`}>
        <img
          src={story.image}
          alt={story.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          style={{ filter: 'brightness(0.75)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-wider uppercase bg-[#050505]/60 text-[#C5A059] rounded-full border border-[#C5A059]/20 font-body backdrop-blur-sm">
          {story.category}
        </span>
      </div>
      <div className="flex items-center gap-3 text-xs text-[#9C9CA5] mb-2 font-body">
        <span>{story.date}</span>
        <span className="w-1 h-1 rounded-full bg-[#3A3A3D]" />
        <span className="flex items-center gap-1"><Clock size={10} />{story.readTime}</span>
      </div>
      <h3 className={`font-heading italic mb-2 group-hover:text-[#C5A059] transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`} style={{ color: '#E4E4E7' }}>
        {story.title}
      </h3>
      <p className="text-[#9C9CA5] text-sm leading-relaxed font-body">{story.excerpt}</p>
    </motion.article>
  );
}

export default function Stories() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? stories : stories.filter((s) => s.category === activeFilter);

  return (
    <div className="bg-[#050505] text-[#E4E4E7] min-h-screen">
      <CustomCursor />
      <Navbar />
      <PageHero
        title="Stories & Journal"
        tagline="The Journal"
        description="Deep dives into watchmaking, engineering, brand stories, and buying guides — a luxury editorial experience."
      />

      <section className="py-16 md:py-24 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm tracking-wider uppercase font-body transition-all duration-300 shrink-0 ${
                  activeFilter === cat ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30' : 'text-[#9C9CA5] border border-[#3A3A3D] hover:border-[#C5A059]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((story, i) => (
              <StoryCard key={story.id} story={story} index={i} featured={story.featured && i === 0} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}