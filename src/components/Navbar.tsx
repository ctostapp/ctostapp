import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-[9998] transition-all duration-500 ${
          isScrolled 
            ? 'bg-science-header-scrolled backdrop-blur-xl shadow-xl shadow-black/10 border-b border-white/20 py-2' 
            : 'bg-science-header py-2 backdrop-blur-md'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between relative h-16 md:h-auto">
          <Link to="/" className="flex items-center z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <img src="/pic/logo.svg" alt="CTOST" className="h-16 md:h-24 w-auto object-contain" />
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.href}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative font-medium group px-4 py-2 rounded-xl transition-all duration-300 ${
                    location.pathname === link.href
                      ? 'bg-teal-500/20 text-teal-600'
                      : isScrolled 
                        ? 'text-white hover:bg-teal-500/20' 
                        : 'text-white hover:bg-white/20'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  <motion.div
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-teal-500 via-green-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </motion.div>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <motion.a
              href="https://app.ctostapp.com/signin"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 40px rgba(65, 176, 110, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="relative px-6 py-2.5 bg-gradient-to-r from-green-600 to-teal-500 text-white rounded-xl font-semibold shadow-lg shadow-green-600/30 overflow-hidden"
            >
              <span className="relative z-10">Sign In</span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-green-600 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </motion.a>
          </div>

          <button
            className={`md:hidden p-2 rounded-xl transition-all bg-white/10 z-[9999] ${
              isScrolled
                ? 'text-white hover:bg-teal-500/20'
                : 'text-white hover:bg-white/20'
            }`}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998] md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-gradient-to-b from-[#8DECB4] via-[#41B06E] to-[#141E46] shadow-2xl z-[9999] md:hidden overflow-hidden"
              role="dialog"
              aria-modal="true"
            >
              <div className="h-full flex flex-col">
                {/* Mobile drawer header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-[#FFF5E0]/10 shrink-0">
                  <img src="/pic/logo.svg" alt="CTOST" className="h-20 w-auto object-contain" />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={28} className="text-[#FFF5E0]" />
                  </button>
                </div>

                {/* Navigation Links - Scrollable */}
                <div className="flex-1 overflow-y-auto py-6 px-6">
                  <div className="space-y-2">
                    {navLinks.map((link, index) => (
                      <Link key={link.name} to={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                        <motion.div
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08, type: 'spring', damping: 20 }}
                          className={`relative text-[#FFF5E0] text-xl font-semibold py-4 px-5 rounded-xl transition-all duration-200 ${
                            location.pathname === link.href
                              ? 'bg-[#8DECB4]/20 text-[#141E46]'
                              : 'hover:bg-[#FFF5E0]/10'
                          }`}
                        >
                          <span className="relative z-10">{link.name}</span>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Sign In Button - Fixed at bottom */}
                <div className="p-6 border-t border-white/10 shrink-0">
                  <motion.a
                    href="https://app.ctostapp.com/signin"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="block text-center w-full px-6 py-4 rounded-xl bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-[#071228] font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Sign In
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;