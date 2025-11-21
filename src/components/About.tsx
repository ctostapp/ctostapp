import { motion } from 'framer-motion';
import { Target, Users, Shield, Heart, Sparkles, Rocket } from 'lucide-react';
import { useState } from 'react';

const About = () => {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We continuously push the boundaries of what’s possible with AI, developing cutting-edge solutions that redefine enterprise app management.",
      gradient: 'from-[#8DECB4] to-[#41B06E]',
    },
    {
      icon: Users,
      title: "Customer Success",
      description: "Your success defines ours, we’re dedicated to delivering measurable outcomes, optimized performance, and world-class support.",
      gradient: 'from-[#41B06E] to-[#8DECB4]',
    },
    {
      icon: Shield,
      title: "Security & Trust",
      description: "We prioritize enterprise-grade protection with advanced encryption, compliance, and end-to-end data integrity across all our solutions.",
      gradient: 'from-[#8DECB4] to-[#141E46]',
    },
    {
      icon: Heart,
      title: "Passionate Team",
      description: "A collective of AI specialists, engineers, and strategists committed to shaping the future of intelligent application orchestration.",
      gradient: 'from-[#41B06E] to-[#8DECB4]',
    }
  ];

  const stats = [
    // use SVG icons from public/pic: 33.svg..36.svg
    { number: "500+", label: "Enterprise Clients", icon: '/pic/33.svg', gradient: 'from-[#8DECB4] to-[#41B06E]' },
    { number: "99.9%", label: "Uptime SLA", icon: '/pic/34.svg', gradient: 'from-[#41B06E] to-[#141E46]' },
    { number: "10M+", label: "Apps Monitored", icon: '/pic/35.svg', gradient: 'from-[#8DECB4] to-[#141E46]' },
    { number: "50+", label: "Countries Served", icon: '/pic/36.svg', gradient: 'from-[#41B06E] to-[#8DECB4]' }
  ];

  return (
    <section id="about" className="relative min-h-screen bg-[#0B1120] pt-20 pb-12 md:py-24 overflow-hidden">
      {/* Sophisticated Background */}
      <div className="absolute inset-0">
        {/* Gradient Meshes */}
        <motion.div
          className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full opacity-10 blur-[120px]"
          style={{ 
            background: 'radial-gradient(circle, #8DECB4, transparent 70%)',
            y: [50, -50]
          }}
          animate={{ y: [50, -50] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
          style={{ 
            background: 'radial-gradient(circle, #41B06E, transparent 70%)',
            y: [-50, 50]
          }}
          animate={{ y: [-50, 50] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 10 }}
        />
        
        {/* Elegant Grid */}
        <div 
          className="absolute inset-0 opacity-[0.015]" 
          style={{ 
            backgroundImage: 'linear-gradient(#8DECB4 1px, transparent 1px), linear-gradient(90deg, #8DECB4 1px, transparent 1px)',
            backgroundSize: '100px 100px',
          }}
        />

        {/* Floating Orbs */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: i % 2 === 0 ? '#8DECB4' : '#41B06E',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Premium Header with Background Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-20 rounded-3xl overflow-hidden"
        >
          {/* Background Image Container */}
          <div className="relative h-auto md:h-[480px] py-12 md:py-0 flex items-center justify-center min-h-[320px]">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src="/pic/header-bg.jpg" 
                alt="About CTOST" 
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlays for readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#141E46]/95 via-[#141E46]/85 to-[#141E46]/95" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#141E46]/50 via-transparent to-[#141E46]/50" />
            </div>

            {/* Animated Accent Lines */}
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#8DECB4] to-transparent"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#41B06E] to-transparent"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            />

            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-8"
              >
                <span className="px-6 sm:px-8 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#0B1120]/80 text-[#8DECB4] border-2 border-[#8DECB4]/30 inline-flex items-center gap-2 sm:gap-3 backdrop-blur-xl shadow-lg shadow-[#8DECB4]/10">
                  <Sparkles className="w-5 h-5" />
                  ABOUT CTOST
                </span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-snug tracking-tight"
              >
                Transforming App Management
                <motion.span 
                  className="block mt-3 text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-[#8DECB4] via-[#FFF5E0] to-[#41B06E] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                 >
                  Through AI Intelligence
                </motion.span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                   className="text-xs sm:text-base md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
              >
                Revolutionizing how enterprises manage, monitor, and optimize their application 
                ecosystems through intelligent orchestration and predictive analytics.
              </motion.p>

              {/* Floating Feature Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
              >
                {['Founded 2022', '500+ Enterprises', '50+ Countries', 'AI Powered'].map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm font-medium"
                  >
                    {item}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Decorative Corner Elements */}
            <div className="absolute top-6 left-6 w-20 h-20 border-t-2 border-l-2 border-[#8DECB4]/30 rounded-tl-3xl" />
            <div className="absolute top-6 right-6 w-20 h-20 border-t-2 border-r-2 border-[#41B06E]/30 rounded-tr-3xl" />
            <div className="absolute bottom-6 left-6 w-20 h-20 border-b-2 border-l-2 border-[#8DECB4]/30 rounded-bl-3xl" />
            <div className="absolute bottom-6 right-6 w-20 h-20 border-b-2 border-r-2 border-[#41B06E]/30 rounded-br-3xl" />
          </div>
        </motion.div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto mb-24">
          <div className="grid lg:grid-cols-4 gap-8 items-start">
            {/* Stats Cards */}
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                onHoverStart={() => setHoveredStat(index)}
                onHoverEnd={() => setHoveredStat(null)}
                className="relative group"
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              >
                <motion.div
                  className="relative p-8 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-center cursor-pointer overflow-hidden shadow-2xl h-full"
                  whileHover={{ 
                    y: -12, 
                    scale: 1.05,
                    borderColor: 'rgba(141, 236, 180, 0.6)',
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {/* Enhanced glow overlay */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      background: [
                        'radial-gradient(circle at 20% 20%, rgba(141, 236, 180, 0.1) 0%, transparent 70%)',
                        'radial-gradient(circle at 80% 80%, rgba(65, 176, 110, 0.1) 0%, transparent 70%)',
                      ],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />

                  {/* Shimmer effect on hover */}
                  {hoveredStat === index && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(141, 236, 180, 0.1), transparent)',
                      }}
                    />
                  )}

                  {/* Icon */}
                  <motion.div
                    className="relative inline-flex p-6 rounded-2xl mb-6 mx-auto bg-white/10 backdrop-blur-sm"
                    animate={{
                      rotate: hoveredStat === index ? [0, -10, 10, 0] : 0,
                      scale: hoveredStat === index ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* support either a lucide icon component or a string path to an SVG */}
                    {typeof stat.icon === 'string' ? (
                      <img 
                        src={stat.icon} 
                        alt={stat.label + ' icon'} 
                        className="w-16 h-16 object-contain relative z-10" 
                      />
                    ) : (
                      (() => { const IconComp = stat.icon as any; return <IconComp className="w-16 h-16 text-white relative z-10" strokeWidth={2.5} /> })()
                    )}
                    
                    {/* Icon glow */}
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-2xl blur-xl"
                      style={{
                        background: `linear-gradient(135deg, ${stat.gradient})`,
                      }}
                    />
                  </motion.div>

                  {/* Number */}
                  <motion.div 
                    className="text-xl md:text-5xl font-bold mb-3"
                    style={{
                      background: `linear-gradient(135deg, ${stat.gradient})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                    animate={{
                      scale: hoveredStat === index ? [1, 1.1, 1] : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    {stat.number}
                  </motion.div>

                  {/* Label */}
                  <div className="text-base text-gray-300 leading-relaxed">
                    {stat.label}
                  </div>

                  {/* Bottom accent */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1.5"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredStat === index ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ 
                      transformOrigin: 'left',
                      background: `linear-gradient(90deg, ${stat.gradient})`,
                      boxShadow: '0 0 10px rgba(141, 236, 180, 0.6)',
                    }}
                  />

                  {/* Glowing border on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{ border: `1px solid ${stat.gradient.split(' ')[1] || '#8DECB4'}` }}
                    animate={{ opacity: hoveredStat === index ? 0.3 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Story Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#141E46] to-[#41B06E] py-20 mb-24">
          {/* Background orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, 60, 0],
              y: [0, -40, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-[#8DECB4]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, -60, 0],
              y: [0, 40, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFF5E0]/20 rounded-full blur-3xl"
          />

          {/* Section particles */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -120, 0],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.3, 0.5],
                }}
                transition={{
                  duration: 7 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut",
                }}
                className="absolute w-2 h-2 bg-[#FFF5E0] rounded-full shadow-lg"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  boxShadow: '0 0 8px rgba(255, 245, 224, 0.7)',
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="inline-flex items-center gap-2 mb-6"
                >
                  <Rocket className="w-5 h-5 text-[#FFF5E0]" />
                  <span className="text-[#FFF5E0] font-bold">OUR JOURNEY</span>
                </motion.div>
                
                <motion.h2
                  className="text-xl md:text-5xl font-bold mb-6 text-[#FFF5E0]"
                  style={{ textShadow: '0 2px 8px rgba(20, 30, 70, 0.5)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Our Story
                </motion.h2>
              </div>

              <div className="space-y-6 text-xl leading-relaxed text-[#FFF5E0]/90">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Founded in <motion.span
                    animate={{
                      textShadow: [
                        '0 0 10px rgba(141, 236, 180, 0.8)',
                        '0 0 20px rgba(65, 176, 110, 0.8)',
                        '0 0 10px rgba(141, 236, 180, 0.8)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-[#8DECB4] font-semibold"
                  >
                    2022
                  </motion.span> by a visionary team of AI engineers and enterprise technology innovators, CTOSTApp was born from a realization: businesses were struggling to manage increasingly complex, fragmented application landscapes.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  We set out to build an intelligent orchestration platform that could unify applications, automate processes, and deliver actionable insights through real-time AI analytics. Our goal was simply to empower teams to focus on innovation instead of maintenance.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Today, CTOSTApp powers over <motion.span
                    className="text-[#8DECB4] font-semibold"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    500 enterprises
                  </motion.span> across <motion.span
                    className="text-[#41B06E] font-semibold"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    50 countries
                  </motion.span>, monitoring millions of applications daily and transforming how organizations achieve operational efficiency through AI-driven intelligence.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-[#FFF5E0] font-semibold text-2xl"
                  style={{ textShadow: '0 0 10px rgba(255, 245, 224, 0.5)' }}
                >
                  But this is just the beginning. The future of enterprise technology is autonomous, predictive, and self-optimizing — and we’re leading the way in making that future a reality.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-xl md:text-5xl font-bold text-white mb-4">
              Our Core <span className="bg-gradient-to-r from-[#8DECB4] to-[#41B06E] bg-clip-text text-transparent">Values</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 h-full overflow-hidden">
                  {/* Hover gradient */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(135deg, ${index % 2 === 0 ? '#8DECB4' : '#41B06E'}10, transparent)`,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 relative z-10`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <value.icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-white mb-3 relative z-10">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 mb-6 leading-relaxed relative z-10">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#8DECB4]/10 via-[#41B06E]/5 to-transparent" />
          <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.02] border border-white/10" />
          
          <div className="relative p-12 md:p-16 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#8DECB4] to-[#41B06E] flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <h2 className="text-xl md:text-5xl font-bold mb-6 text-white">
              Join Us on This Journey
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Transform your operations or join our team—we'd love to hear from you
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="https://app.ctostapp.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-full font-bold text-lg bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white relative overflow-hidden shadow-lg shadow-[#8DECB4]/20 inline-flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Schedule a Demo
                  <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;