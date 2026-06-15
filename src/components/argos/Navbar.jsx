import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, ChevronLeft, User } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';

const navLinks = [
  { label: 'Apollo III', to: '/collections/apollo' },
  { label: 'Olympus II', to: '/collections/olympus' },
  { label: 'The Movement', to: '/#movement' },
  { label: 'Our Story', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, toggleCart } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (to) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const hash = to.slice(1);
      if (location.pathname === '/') {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = to;
      }
    }
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-12 transition-all duration-500"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          paddingTop: scrolled ? '12px' : '28px',
          paddingBottom: scrolled ? '12px' : '28px',
          background: scrolled ? 'rgba(10, 10, 12, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(197, 160, 89, 0.08)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-4">
            {location.pathname !== '/' && (
              <button
                onClick={() => navigate(-1)}
                className="hidden md:flex text-[#9C9CA5] hover:text-[#C5A059] transition-colors items-center justify-center p-2 rounded-full hover:bg-[#C5A059]/10"
                aria-label="Go back"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <Link
              to="/"
              className="font-heading text-2xl lg:text-3xl tracking-[0.3em] select-none"
              style={{ color: '#E4E4E7' }}
            >
              ARGOS
            </Link>
          </motion.div>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, i) =>
              link.to.startsWith('/#') ? (
                <motion.a
                  key={link.label}
                  href={link.to}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.to); }}
                  className="text-sm tracking-widest uppercase text-[#9C9CA5] hover:text-[#C5A059] transition-colors duration-300 font-body"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
                >
                  {link.label}
                </motion.a>
              ) : (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
                >
                  <Link
                    to={link.to}
                    className="text-sm tracking-widest uppercase text-[#9C9CA5] hover:text-[#C5A059] transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              )
            )}
          </div>

          <div className="flex items-center gap-5 md:gap-6">
            <motion.div
              className="relative text-[#9C9CA5] hover:text-[#C5A059] transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={user ? "/profile" : "/login"}>
                <User size={20} />
              </Link>
            </motion.div>
            
            <motion.button
              className="relative text-[#9C9CA5] hover:text-[#C5A059] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleCart}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#C5A059] text-[#0A0A0C] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>
            
            <button
              className="lg:hidden text-[#E4E4E7]"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-cursor-hover="true"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0A0A0C]/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) =>
              link.to.startsWith('/#') ? (
                <motion.a
                  key={link.label}
                  href={link.to}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.to); }}
                  className="text-3xl font-heading text-[#E4E4E7] py-4 tracking-widest hover:text-[#C5A059] transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link.label}
                </motion.a>
              ) : (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={link.to} className="text-3xl font-heading text-[#E4E4E7] py-4 tracking-widest hover:text-[#C5A059] transition-colors">
                    {link.label}
                  </Link>
                </motion.div>
              )
            )}
            <motion.div
              className="mt-8 flex flex-col items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Link to="/stories" className="text-sm tracking-widest uppercase text-[#9C9CA5] hover:text-[#C5A059] transition-colors font-body">Stories</Link>
              <Link to="/ownership" className="text-sm tracking-widest uppercase text-[#9C9CA5] hover:text-[#C5A059] transition-colors font-body">Ownership</Link>
              <Link to="/contact" className="text-sm tracking-widest uppercase text-[#9C9CA5] hover:text-[#C5A059] transition-colors font-body">Contact</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}