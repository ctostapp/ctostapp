import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Linkedin, ArrowUp, Zap, Globe, TrendingUp, Mail, Facebook, Twitter, Youtube } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const companyLinks = [
    { name: 'About', path: '/about', icon: Globe },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];
  const productLinks = [
    { name: 'Features', path: '/features', icon: Zap },
    { name: 'Pricing', path: '/pricing', icon: TrendingUp },
  ];
  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/CTOSTApp/', name: 'Facebook', color: '#1877F2' },
    { img: '/pic/pinterest.svg', href: 'https://www.pinterest.com/ctostapp/', name: 'Pinterest', color: '#BD081C' },
    { icon: Twitter, href: 'https://x.com/CTOSTApp', name: 'X', color: '#1DA1F2' },
    { icon: Youtube, href: 'https://www.youtube.com/@CTOSTApp', name: 'YouTube', color: '#FF0000' },
    { img: '/pic/f6.svg', href: 'https://www.f6s.com/ctost-app', name: 'F6S', color: '#FF7A5A' },
    { img: '/pic/cb.svg', href: 'https://www.crunchbase.com/organization/ctostapp', name: 'Crunchbase', color: '#2B7BB9' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/ctost-app', name: 'LinkedIn', color: '#0A66C2' },
  ];

  const ICON_COLOR = '#8DECB4';
  const ICON_BG = 'rgba(141, 236, 180, 0.06)';
  const ICON_BORDER = 'rgba(141, 236, 180, 0.18)';

  

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A1424 0%, #0F1B33 50%, #1A2744 100%)' }}>
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full">
          <defs>
            <pattern id="footer-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <motion.path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#41B06E"
                strokeWidth="1"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      {/* Flowing Wave Animation */}
      <div className="absolute top-0 left-0 right-0 h-32 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,50 C300,100 500,0 800,50 C1100,100 1200,50 1200,50 L1200,0 L0,0 Z"
            fill="url(#wave-gradient)"
            animate={{
              d: [
                "M0,50 C300,100 500,0 800,50 C1100,100 1200,50 1200,50 L1200,0 L0,0 Z",
                "M0,30 C300,80 500,20 800,70 C1100,90 1200,30 1200,30 L1200,0 L0,0 Z",
                "M0,50 C300,100 500,0 800,50 C1100,100 1200,50 1200,50 L1200,0 L0,0 Z",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4A90E2" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#41B06E" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#8DECB4" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Geometric Shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-lg"
          style={{
            width: `${40 + i * 10}px`,
            height: `${40 + i * 10}px`,
            left: `${(i * 12) % 100}%`,
            top: `${(i * 15) % 100}%`,
            background: `linear-gradient(135deg, ${i % 2 === 0 ? '#4A90E280' : '#8DECB480'}, transparent)`,
            border: `1px solid ${i % 2 === 0 ? '#4A90E240' : '#8DECB440'}`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 container mx-auto px-6 pt-24 pb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3 mb-6">
              <Link to="/" className="inline-block">
                <img src="pic/logo.svg" alt="CTOST logo" className="h-20 w-auto" />
              </Link>
            </motion.div>
            <p className="text-[#FFF5E0]/70 leading-relaxed mb-6">
              Orchestrating Intelligence for Modern Applications. Transform your ecosystem with AI-powered insights.
            </p>
            
            {/* Social Links with Unique Hover */}
            <div className="flex flex-wrap gap-3 mt-4 items-center justify-center md:justify-start">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredSocial(index)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  className="relative"
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: ICON_BG,
                      border: `2px solid ${ICON_BORDER}`,
                    }}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {social.img ? (
                      (() => {
                        const src = String(social.img);
                        if (src.endsWith('pinterest.svg')) {
                          return (
                            <svg viewBox="0 0 48 48" className="w-6 h-6 relative z-10" aria-hidden>
                              <g fill="none" fillRule="evenodd">
                                <path d="M24 4a20 20 0 100 40 20 20 0 000-40z" fill="transparent" />
                                <text x="24" y="32" textAnchor="middle" fontFamily="Helvetica, Arial, sans-serif" fontSize="22" fill={ICON_COLOR} fontWeight={700}>P</text>
                              </g>
                            </svg>
                          );
                        }
                        if (src.endsWith('f6.svg')) {
                          return (
                            <svg viewBox="0 0 800 800" className="w-6 h-6 relative z-10" aria-hidden>
                              <g fill={ICON_COLOR}>
                                <path d="M156.9 180.1h136.8v57.8h-79.1v124.9h45.8v57.8h-45.8v199.3h-57.8V180.1z" />
                                <path d="M372.4 237.9v124.9h68.5c16.6 0 31.1 14.5 31.1 31v194.7c0 16.7-14.5 31.4-31.1 31.4h-95c-16.6 0-31.1-14.3-31.1-30.6V212.3c0-16.8 14.4-32.2 30.3-32.2h95.9c16.6 0 31.1 14.5 31.1 31v72.7h-57.8v-45.8zm0 182.7v141.5h41.9V420.6h-41.9z" />
                                <path d="M647.1 283.7h-57.8v-45.8h-41.9v124.9l69.1 0.02c16.4 0 30.5 19.7 30.5 35.8v189.7c0 16.8-14.3 31.6-30.5 31.6h-92.9c-16.3 0-30.5-14.4-30.5-30.7v-106l54.3-0.1v79.1h41.9v-141.5l-65.7 0.02c-16.2 0-30.5-14.6-30.5-31.1V211.3c0-16.6 14.3-31.2 30.5-31.2h92.9c16.3 0 30.5 14.6 30.5 31.2v72.4z" />
                              </g>
                            </svg>
                          );
                        }
                        if (src.endsWith('cb.svg')) {
                          return (
                            <svg viewBox="0 0 70 70" className="w-6 h-6 relative z-10" aria-hidden>
                              <g transform="matrix(3 0 0 3 -17 -60)" fill={ICON_COLOR}>
                                <path d="M13.94 33.658a2.962 2.962 0 110.034-2.44h2.296a5.167 5.167 0 100 2.44h-2.296zM23.51 27.257h-.379a5.098 5.098 0 00-2.526.89v-5.752h-2.095v14.794h2.107v-.54a5.167 5.167 0 102.893-9.392zm2.962 5.534v.092a2.94 2.94 0 01-.08.362 2.934 2.934 0 01-.144.373v.046a2.98 2.98 0 01-2.072 1.625l-.281.046h-.063a2.916 2.916 0 01-.322 0 2.962 2.962 0 01-.402-.029h-.057a2.934 2.934 0 01-.752-.23h-.057a2.974 2.974 0 01-.666-.447 2.991 2.991 0 01-.522-.626 2.962 2.962 0 01-.19-.367 2.945 2.945 0 01.035-2.44 2.968 2.968 0 012.377-1.682 2.934 2.934 0 01.304 0 2.968 2.968 0 012.928 2.882 2.957 2.957 0 010 .396z" />
                              </g>
                            </svg>
                          );
                        }

                        // fallback to image if no inline option
                        return (
                          <img src={social.img} alt={social.name} className="w-6 h-6 relative z-10 object-contain" style={{ opacity: 0.95 }} />
                        );
                      })()
                    ) : (
                      React.createElement(social.icon as any, { className: 'w-5 h-5 relative z-10', style: { color: ICON_COLOR } })
                    )}
                    
                    {hoveredSocial === index && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{
                          background: ICON_COLOR,
                          borderRadius: '50%',
                        }}
                      />
                    )}
                  </motion.div>
                  
                  {hoveredSocial === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-bold whitespace-nowrap"
                      style={{ color: ICON_COLOR }}
                    >
                      {social.name}
                    </motion.div>
                  )}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xl font-bold mb-6" style={{ color: '#FFF5E0' }}>
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="flex items-center gap-3 group"
                  >
                    <motion.div
                      className="p-2 rounded-lg"
                      style={{ background: 'rgba(74, 144, 226, 0.1)' }}
                      whileHover={{
                        background: 'rgba(74, 144, 226, 0.3)',
                        x: 5,
                      }}
                    >
                      <link.icon className="w-4 h-4 text-[#8DECB4]" />
                    </motion.div>
                    <span className="text-[#FFF5E0]/70 group-hover:text-[#8DECB4] transition-colors">
                      {link.name}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xl font-bold mb-6" style={{ color: '#FFF5E0' }}>
              Product
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="flex items-center gap-3 group"
                  >
                    <motion.div
                      className="p-2 rounded-lg"
                      style={{ background: 'rgba(65, 176, 110, 0.1)' }}
                      whileHover={{
                        background: 'rgba(65, 176, 110, 0.3)',
                        x: 5,
                      }}
                    >
                      <link.icon className="w-4 h-4 text-[#8DECB4]" />
                    </motion.div>
                    <span className="text-[#FFF5E0]/70 group-hover:text-[#8DECB4] transition-colors">
                      {link.name}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-8" style={{ borderColor: 'rgba(141, 236, 180, 0.2)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <motion.p
                className="text-[#FFF5E0]/60 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                © 2025 CTOST. All rights reserved.
              </motion.p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-[#FFF5E0]/40 hidden md:inline">•</span>
                <Link 
                  to="/privacy" 
                  className="text-[#FFF5E0]/60 hover:text-[#8DECB4] transition-colors"
                >
                  Privacy Policy
                </Link>
                <span className="text-[#FFF5E0]/40">•</span>
                <Link 
                  to="/terms" 
                  className="text-[#FFF5E0]/60 hover:text-[#8DECB4] transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <motion.div
                className="flex items-center gap-2 text-[#FFF5E0]/60 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                All systems operational
              </motion.div>

              {/* Scroll to Top Button */}
              <motion.button
                onClick={scrollToTop}
                className="p-3 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #4A90E2, #41B06E)',
                }}
                whileHover={{
                  scale: 1.1,
                  y: -3,
                  boxShadow: '0 10px 30px rgba(74, 144, 226, 0.4)',
                }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowUp className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Gradient Border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background: 'linear-gradient(to right, #4A90E2, #41B06E, #8DECB4)',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </footer>
  );
};9

export default Footer;