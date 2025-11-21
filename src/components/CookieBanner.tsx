import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setTimeout(() => setIsVisible(true), 800);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'false');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
              {location.pathname === '/' ? (
            (() => {
              const node = (
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 40, opacity: 0 }}
                  className="fixed left-0 right-0 flex justify-center z-50 pointer-events-auto"
                  style={{ bottom: 24 }}
                >
                  <div className="max-w-2xl w-[90%] bg-cream/5 glassmorphic rounded-3xl p-6 shadow-2xl border border-green-light/30">
                    <button
                      onClick={handleDecline}
                      className="absolute top-4 right-4 text-navy/50 hover:text-navy transition-colors"
                    >
                      <X size={20} />
                    </button>

                    <div className="flex items-start space-x-4">
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      >
                        <Cookie className="w-8 h-8 text-green-dark" />
                      </motion.div>

                      <div className="flex-1">
                        <h3 className="font-bold text-navy mb-2">We value your privacy</h3>
                        <p className="text-sm text-navy/70 mb-4">
                          We use cookies to enhance your browsing experience, serve personalized content,
                          and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                        </p>

                        <div className="flex space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleAccept}
                            className="px-4 py-2 bg-green-dark text-white rounded-full font-medium shadow-glow-sm hover:shadow-glow-md transition-shadow"
                          >
                            Accept All
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleDecline}
                            className="px-4 py-2 border-2 border-green-dark text-green-dark rounded-full font-medium hover:bg-green-dark/10 transition-colors"
                          >
                            Decline
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
              // Always portal the home banner to document.body to avoid it being
              // trapped by transformed/positioned ancestors (ensures fixed positioning works).
              return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
            })()
          ) : (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed bottom-6 right-6 md:right-6 md:max-w-md z-50"
            >
              <div className="glassmorphic rounded-3xl p-6 shadow-2xl border border-green-light/30">
                <button
                  onClick={handleDecline}
                  className="absolute top-4 right-4 text-navy/50 hover:text-navy transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="flex items-start space-x-4">
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <Cookie className="w-8 h-8 text-green-dark" />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="font-bold text-navy mb-2">We value your privacy</h3>
                    <p className="text-sm text-navy/70 mb-4">
                      We use cookies to enhance your browsing experience, serve personalized content,
                      and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                    </p>

                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAccept}
                        className="flex-1 px-4 py-2 bg-green-dark text-white rounded-full font-medium shadow-glow-sm hover:shadow-glow-md transition-shadow"
                      >
                        Accept All
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleDecline}
                        className="flex-1 px-4 py-2 border-2 border-green-dark text-green-dark rounded-full font-medium hover:bg-green-dark/10 transition-colors"
                      >
                        Decline
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
