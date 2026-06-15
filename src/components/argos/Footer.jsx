import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Twitter, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '@/lib/watchData';

const footerLinks = [
  {
    title: 'Collections',
    links: [
      { label: 'Apollo III', to: '/collections/apollo' },
      { label: 'Olympus II', to: '/collections/olympus' },
      { label: 'All Collections', to: '/collections' },
    ],
  },
  {
    title: 'Stories',
    links: [
      { label: 'The Journal', to: '/stories' },
      { label: 'Watchmaking', to: '/stories' },
      { label: 'Buying Guides', to: '/stories' },
    ],
  },
  {
    title: 'Ownership',
    links: [
      { label: 'Warranty', to: '/ownership' },
      { label: 'Service & Support', to: '/ownership' },
      { label: 'FAQ', to: '/ownership' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const ref = useRef(null);
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const brandName = 'ARGOS';

  return (
    <footer ref={ref} className="relative bg-[#0A0A0C] overflow-hidden">
      <div className="relative py-20 md:py-32 flex items-center justify-center overflow-hidden">
        <div className="flex">
          {brandName.split('').map((letter, i) => (
            <motion.span
              key={i}
              className="font-heading text-[48px] sm:text-[80px] md:text-[150px] lg:text-[250px] font-bold select-none inline-block"
              style={{
                color: 'transparent',
                WebkitTextStroke: hoveredLetter === i ? '1px #C5A059' : '1px rgba(197,160,89,0.12)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={() => setHoveredLetter(i)}
              onMouseLeave={() => setHoveredLetter(null)}
              animate={hoveredLetter === i ? { y: [0, -15, 0], scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              data-cursor-hover="true"
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          style={{
            background: `radial-gradient(ellipse at ${hoveredLetter !== null ? (hoveredLetter / brandName.length) * 100 : 50}% 50%, rgba(197,160,89,0.05) 0%, transparent 50%)`,
            transition: 'background 0.3s ease',
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-16 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="font-heading text-2xl tracking-[0.3em] mb-6 inline-block" style={{ color: '#E4E4E7' }}>
              ARGOS
            </Link>
            <p className="text-[#9C9CA5] text-sm leading-relaxed mb-6 font-body mt-4">
              Premium mechanical watches for the modern connoisseur. Japanese precision, Indian soul.
            </p>
            <div className="flex gap-4">
              <a href={contactInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#C5A059]/10 flex items-center justify-center text-[#9C9CA5] hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all duration-300" data-cursor-hover="true">
                <Instagram size={16} />
              </a>
              <a href={contactInfo.social.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#C5A059]/10 flex items-center justify-center text-[#9C9CA5] hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all duration-300" data-cursor-hover="true">
                <Youtube size={16} />
              </a>
              <a href={contactInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#C5A059]/10 flex items-center justify-center text-[#9C9CA5] hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all duration-300" data-cursor-hover="true">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <p className="text-[#C5A059] text-xs tracking-widest uppercase mb-6 font-body">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[#9C9CA5] hover:text-[#E4E4E7] text-sm transition-colors duration-300 font-body flex items-center gap-1 group/link"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover/link:opacity-100 group-hover/link:translate-y-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#C5A059]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#9C9CA5]/50 text-xs font-body">
            © {new Date().getFullYear()} Argos Watches. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/contact" className="text-[#9C9CA5]/50 text-xs hover:text-[#C5A059] transition-colors font-body">Privacy Policy</Link>
            <Link to="/contact" className="text-[#9C9CA5]/50 text-xs hover:text-[#C5A059] transition-colors font-body">Terms of Service</Link>
            <Link to="/contact" className="text-[#9C9CA5]/50 text-xs hover:text-[#C5A059] transition-colors font-body">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}