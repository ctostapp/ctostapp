import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, Award, TrendingUp, Users, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const testimonials = [
    {
      name: 'FinTech Solutions',
      role: 'CEO',
      company: 'FinTech Solutions',
      image: '/pic/20.svg',
      content: 'CTOSTApp has transformed how we manage our application ecosystem. The AI-driven insights and real-time monitoring have dramatically reduced downtime, improved efficiency, and empowered our team to make faster, smarter decisions.',
      rating: 5,
      metric: 'Reduced Downtime',
      color: '#4A90E2',
    },
    {
      name: 'Global E-Commerce Enterprise',
      role: 'CTO',
      company: 'Global E-Commerce Enterprise',
      image: '/pic/21.svg',
      content: 'Integrating all our business applications through this platform was seamless. The predictive analytics and automated optimization features have enhanced performance and significantly cut operational costs across our infrastructure.',
      rating: 5,
      metric: 'Operational Savings',
      color: '#41B06E',
    },
    {
      name: 'SaaS Company',
      role: 'Head of Operations',
      company: 'SaaS Company',
      image: '/pic/22.svg',
      content: 'From workflow orchestration to intelligent automation, CTOSTApp delivers enterprise-grade reliability. The dashboards provide clear, actionable insights, allowing our team to proactively address issues and optimize resources effectively.',
      rating: 5,
      metric: 'Improved Efficiency',
      color: '#8DECB4',
    },
  ];

  const stats = [
    { icon: Users, label: '10K+', sublabel: 'Active Users' },
    { icon: Award, label: '98%', sublabel: 'Satisfaction' },
    { icon: TrendingUp, label: '500%', sublabel: 'ROI Average' },
    { icon: Sparkles, label: '24/7', sublabel: 'Support' },
  ];

  // Auto-scroll with smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? -45 : 45,
    }),
  };

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B1120 0%, #0F1629 25%, #0B1120 50%, #0F1629 75%, #0B1120 100%)' }}>
      {/* Animated Gradient Waves */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(74, 144, 226, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(141, 236, 180, 0.3) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${100 + i * 30}px`,
              height: `${100 + i * 30}px`,
              left: `${(i * 15) % 80}%`,
              top: `${(i * 20) % 80}%`,
              background: `radial-gradient(circle, ${testimonials[i % 3].color}20 0%, transparent 70%)`,
              filter: 'blur(40px)',
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full backdrop-blur-xl"
            style={{
              background: 'rgba(74, 144, 226, 0.1)',
              border: '2px solid rgba(141, 236, 180, 0.3)',
            }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(74, 144, 226, 0.3)',
                '0 0 40px rgba(141, 236, 180, 0.5)',
                '0 0 20px rgba(74, 144, 226, 0.3)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-[#8DECB4]" />
            </motion.div>
            <span className="text-sm font-bold text-[#FFF5E0] tracking-wider">CUSTOMER SUCCESS STORIES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
            style={{
              background: 'linear-gradient(135deg, #FFF5E0 0%, #4A90E2 50%, #8DECB4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em',
            }}
          >
            Trusted by Industry Heads
          </motion.h2>
          
          <motion.p
            className="text-xl md:text-2xl text-[#FFF5E0]/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            See what engineering teams around the world are saying about CTOST
          </motion.p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 px-8 py-4 rounded-2xl backdrop-blur-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(141, 236, 180, 0.2)',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{
                scale: 1.05,
                background: 'rgba(141, 236, 180, 0.1)',
                border: '1px solid rgba(141, 236, 180, 0.4)',
              }}
            >
              <motion.div
                className="p-3 rounded-xl"
                style={{ background: 'rgba(74, 144, 226, 0.2)' }}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <stat.icon className="w-6 h-6 text-[#8DECB4]" />
              </motion.div>
              <div>
                <div className="text-2xl font-bold text-[#FFF5E0]">{stat.label}</div>
                <div className="text-sm text-[#FFF5E0]/60">{stat.sublabel}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Carousel */}
        <div className="max-w-7xl mx-auto relative" style={{ perspective: '2000px' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
                scale: { duration: 0.5 },
                rotateY: { duration: 0.7 },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Left Side - Image & Info */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <motion.div
                    className="relative mx-auto w-80 h-80"
                    animate={{
                      y: [0, -20, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {/* Decorative Rings */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border-2"
                        style={{
                          borderColor: `${testimonials[currentIndex].color}40`,
                          transform: `scale(${1 + i * 0.15})`,
                        }}
                        animate={{
                          rotate: 360,
                          scale: [1 + i * 0.15, 1.1 + i * 0.15, 1 + i * 0.15],
                        }}
                        transition={{
                          rotate: { duration: 10 + i * 2, repeat: Infinity, ease: "linear" },
                          scale: { duration: 3, repeat: Infinity },
                        }}
                      />
                    ))}

                    {/* Main Image */}
                    <motion.div
                      className="absolute inset-0 m-auto w-64 h-64 rounded-full overflow-hidden border-4"
                      style={{
                        borderColor: testimonials[currentIndex].color,
                        boxShadow: `0 20px 60px ${testimonials[currentIndex].color}50`,
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <img
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-contain bg-transparent"
                      />
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: `radial-gradient(circle, transparent 50%, ${testimonials[currentIndex].color}40 100%)`,
                        }}
                        animate={{ opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>

                    {/* Metric Badge */}
                    <motion.div
                      className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full backdrop-blur-xl font-bold text-lg"
                      style={{
                        background: `linear-gradient(135deg, ${testimonials[currentIndex].color}, ${testimonials[currentIndex].color}80)`,
                        color: '#FFF',
                        boxShadow: `0 10px 40px ${testimonials[currentIndex].color}60`,
                      }}
                      initial={{ scale: 0, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ delay: 0.5, type: "spring" }}
                    >
                      {testimonials[currentIndex].metric}
                    </motion.div>

                    {/* Floating Stars */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          background: testimonials[currentIndex].color,
                          left: '50%',
                          top: '50%',
                          transformOrigin: `${100 + i * 10}px ${Math.sin(i) * 50}px`,
                        }}
                        animate={{
                          rotate: 360,
                          scale: [0.5, 1.5, 0.5],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: "linear",
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>

                {/* Right Side - Testimonial Content */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div
                    className="relative p-10 rounded-3xl backdrop-blur-xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: `2px solid ${testimonials[currentIndex].color}40`,
                      boxShadow: `0 20px 60px ${testimonials[currentIndex].color}30`,
                    }}
                  >
                    {/* Quote Icon */}
                    <motion.div
                      className="absolute -top-6 -left-6 p-4 rounded-2xl"
                      style={{ background: testimonials[currentIndex].color }}
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Quote className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Star Rating */}
                    <div className="flex gap-2 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0, rotate: -180 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                        >
                          <Star
                            className="w-6 h-6"
                            style={{
                              color: testimonials[currentIndex].color,
                              fill: testimonials[currentIndex].color,
                              filter: `drop-shadow(0 0 8px ${testimonials[currentIndex].color})`,
                            }}
                          />
                        </motion.div>
                      ))}
                    </div>

                    {/* Content */}
                    <motion.p
                      className="text-xl md:text-2xl leading-relaxed mb-8 italic"
                      style={{ color: '#FFF5E0', opacity: 0.9 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      "{testimonials[currentIndex].content}"
                    </motion.p>

                    {/* Author Info */}
                    <motion.div
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <div className="w-1 h-16 rounded-full" style={{ background: testimonials[currentIndex].color }} />
                      <div>
                        <h4 className="text-2xl font-bold text-[#FFF5E0] mb-1">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-lg" style={{ color: testimonials[currentIndex].color }}>
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                    </motion.div>

                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl pointer-events-none"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${testimonials[currentIndex].color}20, transparent)`,
                      }}
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Indicator */}
          <motion.div
            className="flex justify-center gap-3 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className="relative h-2 rounded-full overflow-hidden cursor-pointer"
                style={{
                  width: index === currentIndex ? '48px' : '12px',
                  background: index === currentIndex ? testimonial.color : 'rgba(255, 255, 255, 0.2)',
                }}
                whileHover={{ scale: 1.2 }}
              >
                {index === currentIndex && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: testimonial.color }}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 5, ease: 'linear' }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Bottom Company Logos Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#FFF5E0]/60 text-sm mb-6 uppercase tracking-wider">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                className="px-8 py-4 rounded-xl backdrop-blur-sm"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  background: `${testimonial.color}20`,
                  border: `1px solid ${testimonial.color}`,
                }}
              >
                <span className="text-xl font-bold" style={{ color: testimonial.color }}>
                  {testimonial.company}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;