import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { stories } from '@/lib/watchData';

function StoryCard({ story, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/stories`} className="block group">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-5">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            style={{ filter: 'brightness(0.8)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
          <span className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-wider uppercase bg-[#050505]/60 text-[#C5A059] rounded-full border border-[#C5A059]/20 font-body backdrop-blur-sm">
            {story.category}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#9C9CA5] mb-2 font-body">
          <span>{story.date}</span>
          <span className="w-1 h-1 rounded-full bg-[#3A3A3D]" />
          <span className="flex items-center gap-1"><Clock size={10} />{story.readTime}</span>
        </div>
        <h3 className="font-heading text-xl italic mb-2 group-hover:text-[#C5A059] transition-colors" style={{ color: '#E4E4E7' }}>
          {story.title}
        </h3>
        <p className="text-[#9C9CA5] text-sm leading-relaxed font-body">{story.excerpt}</p>
      </Link>
    </motion.div>
  );
}

export default function StoriesPreview() {
  const featuredStories = stories.filter((s) => s.featured);

  return (
    <section className="relative py-24 md:py-32 bg-[#0A0A0C]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-body"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Stories & Journal
            </motion.p>
            <motion.h2
              className="font-heading text-4xl md:text-6xl font-light italic"
              style={{ color: '#E4E4E7' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              The Journal
            </motion.h2>
            <motion.p
              className="text-[#9C9CA5] text-base max-w-md mt-3 font-body"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Deep dives into watchmaking, engineering, and the stories behind the brand.
            </motion.p>
          </div>
          <Link
            to="/stories"
            className="flex items-center gap-2 text-[#C5A059] text-sm tracking-wider uppercase font-body group shrink-0"
          >
            View All Stories
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredStories.map((story, i) => (
            <StoryCard key={story.id} story={story} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}