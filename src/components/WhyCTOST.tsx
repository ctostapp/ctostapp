import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, BarChart3, Cpu } from 'lucide-react';
import { useState } from 'react';

const WhyCTOST = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    {
      icon: Shield,
      title: '99.9% Uptime',
      description:
        'Experience enterprise-level reliability powered by AI-driven monitoring, adaptive load balancing, and instant failover protection to ensure uninterrupted performance.',
      stat: '99.9%',
      glowColor: 'rgba(141, 236, 180, 0.3)',
      image: '/pic/8.svg',
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description:
        'Achieve ultra-fast data processing with sub-millisecond latency, enabling seamless orchestration and real-time responsiveness across mission-critical operations.',
      stat: '<1ms',
      glowColor: 'rgba(141, 236, 180, 0.3)',
      image: '/pic/9.svg',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description:
        'Gain powerful insights into performance trends and system behavior with predictive, AI-powered analytics that drive optimization and strategic decision-making.',
      stat: '10x',
      glowColor: 'rgba(65, 176, 110, 0.3)',
      image: '/pic/10.svg',
    },
    {
      icon: Cpu,
      title: 'Smart Automation',
      description:
        'Empower your ecosystem with continuous automation, intelligent workflow execution, and self-healing capabilities that enhance resilience and efficiency around the clock.',
      stat: '24/7',
      glowColor: 'rgba(65, 176, 110, 0.3)',
      image: '/pic/11.svg',
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0B1120 0%, #0F1629 50%, #0B1120 100%)' }}>
      {/* Sophisticated floating particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full"
            style={{
              background: i % 3 === 0 ? '#8DECB4' : '#41B06E',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.2, 0.6, 0.2],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Elegant gradient orbs */}
      <motion.div
        className="absolute top-20 left-10 w-[600px] h-[600px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8DECB4 0%, transparent 70%)' }}
        animate={{
          x: [0, 60, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-[700px] h-[700px] rounded-full opacity-12 blur-3xl"
        style={{ background: 'radial-gradient(circle, #41B06E 0%, transparent 70%)' }}
        animate={{
          x: [0, -50, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle geometric accent */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <motion.circle
            cx="20"
            cy="20"
            r="30"
            fill="none"
            stroke="#8DECB4"
            strokeWidth="0.5"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="80"
            cy="80"
            r="25"
            fill="none"
            stroke="#41B06E"
            strokeWidth="0.5"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
            style={{ 
              color: '#FFF5E0',
              letterSpacing: '-0.01em',
            }}
          >
            Why Do You {' '}
            <motion.span
              className="inline-block relative"
              style={{ 
                background: 'linear-gradient(135deg, #8DECB4 0%, #41B06E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              animate={{
                textShadow: [
                  '0 0 15px rgba(141, 236, 180, 0.4)',
                  '0 0 30px rgba(65, 176, 110, 0.4)',
                  '0 0 15px rgba(141, 236, 180, 0.4)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Select CTOST?
            </motion.span>
            ?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto leading-relaxed text-center text-base md:text-lg"
            style={{ color: '#FFF5E0', opacity: 0.95 }}
          >
            <p className="mb-4">We help teams easily manage, monitor, and optimize their apps with real-time insights, smart automation, and reliable performance.</p>

            <h4 className="font-semibold text-lg mb-2" style={{ color: '#FFF5E0' }}>Built for Modern Teams</h4>
            <p style={{ color: '#FFF5E0', opacity: 0.75 }}>
              Designed for forward-thinking teams that demand precision, innovation, and efficiency in every layer of application management, delivering unmatched intelligence and control.
            </p>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                className="relative rounded-2xl p-8 h-full backdrop-blur-xl overflow-hidden"
                style={{
                  background: 'rgba(255, 245, 224, 0.03)',
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  borderColor: hoveredIndex === index ? '#8DECB4' : 'rgba(141, 236, 180, 0.1)',
                  boxShadow: hoveredIndex === index 
                    ? `0 20px 60px -10px ${feature.glowColor}, 0 0 0 1px rgba(141, 236, 180, 0.2)` 
                    : 'none',
                }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                {/* Hover gradient overlay */}
                <motion.div
                  className="absolute inset-0 opacity-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(141, 236, 180, 0.05) 0%, rgba(65, 176, 110, 0.05) 100%)',
                  }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 opacity-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(141, 236, 180, 0.3), transparent)',
                    transform: 'skewX(-20deg)',
                  }}
                  animate={{
                    opacity: hoveredIndex === index ? [0, 1, 0] : 0,
                    x: hoveredIndex === index ? [-1000, 1000] : -1000,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: hoveredIndex === index ? Infinity : 0,
                    repeatDelay: 1,
                  }}
                />

                {/* Icon container - enhanced with images */}
                <motion.div
                  animate={{
                    scale: hoveredIndex === index ? 1.15 : 1,
                    rotate: hoveredIndex === index ? [0, -8, 8, 0] : 0,
                  }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                  className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: hoveredIndex === index 
                      ? 'linear-gradient(135deg, #8DECB4 0%, #41B06E 100%)'
                      : 'rgba(141, 236, 180, 0.15)',
                    boxShadow: hoveredIndex === index 
                      ? `0 15px 40px ${feature.glowColor}, 0 0 60px ${feature.glowColor}` 
                      : '0 5px 15px rgba(141, 236, 180, 0.1)',
                  }}
                >
                  {feature.image ? (
                    <motion.img 
                      src={feature.image} 
                      alt={`${feature.title} icon`}
                      className="w-12 h-12 object-contain"
                      animate={{ 
                        filter: hoveredIndex === index 
                          ? ['brightness(1)', 'brightness(1.3)', 'brightness(1)']
                          : 'brightness(1)'
                      }}
                      transition={{ duration: 1.5, repeat: hoveredIndex === index ? Infinity : 0 }}
                    />
                  ) : (
                    <feature.icon 
                      className="w-9 h-9" 
                      style={{ 
                        color: hoveredIndex === index ? '#141E46' : '#8DECB4',
                        strokeWidth: 2.5,
                      }} 
                    />
                  )}
                  
                  {/* Enhanced rotating glow ring on hover */}
                  {hoveredIndex === index && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-2xl"
                        style={{ 
                          background: 'linear-gradient(135deg, transparent 0%, rgba(255, 245, 224, 0.3) 50%, transparent 100%)',
                        }}
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      />
                      
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: '#FFF5E0',
                            left: '50%',
                            top: '50%',
                            marginLeft: '-4px',
                            marginTop: '-4px',
                            transformOrigin: `${35 + i * 5}px 0`,
                            boxShadow: '0 0 10px #FFF5E0',
                          }}
                          animate={{
                            rotate: [0, 360],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: 'linear',
                          }}
                        />
                      ))}
                    </>
                  )}
                </motion.div>

                {/* Stat */}
                <motion.div
                  className="text-4xl font-bold mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #8DECB4 0%, #41B06E 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                  animate={{
                    scale: hoveredIndex === index ? [1, 1.08, 1] : 1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.stat}
                </motion.div>

                {/* Title */}
                <h3 
                  className="text-xl font-bold mb-3" 
                  style={{ color: '#FFF5E0' }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p 
                  className="text-sm leading-relaxed" 
                  style={{ color: '#FFF5E0', opacity: 0.65 }}
                >
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ 
                    background: 'linear-gradient(90deg, #8DECB4 0%, #41B06E 100%)',
                    transformOrigin: 'left',
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                />

                {/* Corner glow */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at top right, rgba(141, 236, 180, 0.15) 0%, transparent 70%)',
                  }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <Link to="/pricing" className="inline-block">
            <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 50px rgba(141, 236, 180, 0.3)',
            }}
            whileTap={{ scale: 0.98 }}
            className="relative px-10 py-4 rounded-2xl font-bold text-lg overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #8DECB4 0%, #41B06E 100%)',
              color: '#141E46',
            }}
          >
            <motion.span
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
              }}
              animate={{
                x: ['-200%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
            <span className="relative z-10">Discover The Features</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyCTOST;