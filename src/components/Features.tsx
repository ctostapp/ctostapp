import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { useState, useRef } from 'react';

const Features = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const features = [
    {
      // using SVG icons from public/pic for specific topics (23-28.svg)
      icon: '/pic/23.svg',
      title: "Centralized Orchestration",
      description: "Bring every business application together within one intelligent control center. Achieve seamless coordination, faster deployment, and simplified management at scale.",
      gradient: "from-[#8DECB4] to-[#41B06E]",
      color: "#8DECB4",
      stat: "99.9%",
      statLabel: "Uptime",
      benefits: ["Achieve seamless coordination", "Faster deployments", "Simplified management at scale"]
    },
    {
      icon: '/pic/24.svg',
      title: "Real-Time Monitoring",
      description: "Gain complete visibility into your ecosystem with live performance tracking, health metrics, and proactive system alerts.",
      gradient: "from-[#41B06E] to-[#8DECB4]",
      color: "#41B06E",
      stat: "<100ms",
      statLabel: "Latency",
      benefits: ["Live performance tracking", "Health metrics", "Proactive alerts"]
    },
    {
      icon: '/pic/28.svg',
      title: "AI-Driven Analytics",
      description: "Harness advanced machine learning to anticipate issues, reveal performance trends, and drive continuous optimization.",
      gradient: "from-[#8DECB4] to-[#41B06E]",
      color: "#8DECB4",
      stat: "85%",
      statLabel: "Faster Insights",
      benefits: ["Predictive ML models", "Trend forecasting", "Actionable recommendations"]
    },
    {
      icon: '/pic/27.svg',
      title: "Workflow Optimization",
      description: "Automate repetitive tasks and improve efficiency with AI-generated recommendations tailored to your unique workflows.",
      gradient: "from-[#41B06E] to-[#8DECB4]",
      color: "#41B06E",
      stat: "3x",
      statLabel: "Productivity",
      benefits: ["AI-generated recommendations", "Reduced manual steps", "Faster delivery"]
    },
    {
      icon: '/pic/25.svg',
      title: "Smart Alerts",
      description: "Stay proactive with intelligent, predictive notifications that detect anomalies and prevent performance degradation in real time.",
      gradient: "from-[#8DECB4] to-[#41B06E]",
      color: "#8DECB4",
      stat: "Real-time",
      statLabel: "Notifications",
      benefits: ["Predictive anomaly detection", "Real-time notifications", "Automated escalation"]
    },
    {
      icon: '/pic/26.svg',
      title: "Access Control",
      description: "Protect your infrastructure with advanced, role-based permissions and granular access management for complete platform security.",
      gradient: "from-[#41B06E] to-[#8DECB4]",
      color: "#41B06E",
      stat: "100%",
      statLabel: "Secure",
      benefits: ["Role-based permissions", "Granular access management", "Comprehensive audits"]
    }
  ];

  const capabilities = [
    {
      icon: '/pic/29.svg',
      title: "Intelligent Automation",
      description: "Empower teams with AI-driven decision-making that automates workflows and accelerates delivery.",
      gradient: "from-[#8DECB4] to-[#41B06E]",
      stats: ["70% time saved", "Zero errors", "24/7 operation"]
    },
    {
      icon: '/pic/30.svg',
      title: "Predictive Scaling",
      description: "Ensure performance stability with automated resource scaling based on AI-predicted usage demands.",
      gradient: "from-[#41B06E] to-[#8DECB4]",
      stats: ["Auto-scaling", "Cost optimized", "Peak ready"]
    },
    {
      icon: '/pic/31.svg',
      title: "Enterprise Security",
      description: "Protect your data with bank-level encryption and full SOC 2 Type II and ISO 27001 compliance.",
      gradient: "from-[#8DECB4] to-[#41B06E]",
      stats: ["SOC 2 certified", "256-bit encryption", "Zero breaches"]
    },
    {
      icon: '/pic/32.svg',
      title: "Multi-Cloud Support",
      description: "Deploy and manage seamlessly across AWS, Azure, and GCP through a unified, intuitive interface.",
      gradient: "from-[#41B06E] to-[#8DECB4]",
      stats: ["3 cloud platforms", "Unified control", "No vendor lock"]
    }
  ];

  return (
    <section id="features" ref={containerRef} className="relative min-h-screen bg-[#0B1120] pt-20 pb-12 md:py-24 overflow-hidden">
      {/* Sophisticated Background */}
      <div className="absolute inset-0">
        {/* Gradient Meshes */}
        <motion.div
          className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full opacity-10 blur-[120px]"
          style={{ 
            background: 'radial-gradient(circle, #8DECB4, transparent 70%)',
            y: y1 
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
          style={{ 
            background: 'radial-gradient(circle, #41B06E, transparent 70%)',
            y: y2 
          }}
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
          <div className="relative h-auto md:h-[480px] flex items-center justify-center py-12 md:py-0 min-h-[320px]">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src="/pic/header-bg.jpg" 
                alt="Enterprise Platform" 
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
                <span className="px-6 sm:px-8 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#141E46]/80 text-[#8DECB4] border-2 border-[#8DECB4]/30 inline-flex items-center gap-2 sm:gap-3 backdrop-blur-xl shadow-lg shadow-[#8DECB4]/10">
                  <Sparkles className="w-5 h-5" />
                  ENTERPRISE-GRADE PLATFORM
                </span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-snug tracking-tight"
              >
                Everything You Need to
                <motion.span 
                  className="block mt-3 text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-[#8DECB4] via-[#FFF5E0] to-[#41B06E] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  Scale and Streamline Your Operations
                </motion.span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xs sm:text-base md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
              >
                Empower your organization with enterprise-grade capabilities and AI-powered orchestration designed for modern, data-driven teams.
              </motion.p>

              {/* Floating Feature Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
              >
                {['10M+ API Calls Daily', '99.99% Success Rate', '50ms Average Response Time', '24/7 Expert Support'].map((item, idx) => (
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

        {/* Main Feature Showcase with Beautiful Staggered Grid */}
        <div className="max-w-7xl mx-auto mb-24">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Powerful <span className="bg-gradient-to-r from-[#8DECB4] via-[#FFF5E0] to-[#41B06E] bg-clip-text text-transparent">Features</span>
            </h3>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to orchestrate, monitor, and optimize your entire application ecosystem
            </p>
          </motion.div>

          {/* Beautiful Staggered Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={index === 0 || index === features.length - 1 ? "lg:col-span-1" : ""}
              >
                <FeatureCard 
                  feature={feature} 
                  index={index}
                  hoveredIndex={hoveredIndex}
                  setHoveredIndex={setHoveredIndex}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Advanced Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-xl md:text-5xl font-bold text-white mb-4">
              Advanced <span className="bg-gradient-to-r from-[#8DECB4] to-[#41B06E] bg-clip-text text-transparent">Capabilities</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Built for scale, designed for performance, secured for enterprise
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {capabilities.map((capability, index) => (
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
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${capability.gradient} flex items-center justify-center mb-6 relative z-10`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* support lucide components or SVG path strings */}
                    {typeof capability.icon === 'string' ? (
                      <img src={capability.icon} alt={capability.title + ' icon'} className="w-7 h-7 object-contain" />
                    ) : (
                      (() => {
                        const IconComp = capability.icon as any;
                        return <IconComp className="w-7 h-7 text-white" strokeWidth={2} />;
                      })()
                    )}
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-white mb-3 relative z-10">
                    {capability.title}
                  </h4>
                  <p className="text-gray-400 mb-6 leading-relaxed relative z-10">
                    {capability.description}
                  </p>

                  <div className="space-y-2 relative z-10">
                    {capability.stats.map((stat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-[#8DECB4]" />
                        <span className="text-gray-400">{stat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Premium CTA */}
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
              Ready to Redefine Your Operations?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join forward-thinking enterprises transforming their ecosystems with AI-powered orchestration and analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="https://app.ctostapp.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-full font-bold text-lg border-2 border-[#8DECB4]/30 text-[#8DECB4] backdrop-blur-sm hover:bg-[#8DECB4]/5 transition-colors inline-flex items-center justify-center relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Explore Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/0"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 0.03 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#8DECB4]" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#8DECB4]" />
                14-day free trial
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#8DECB4]" />
                Cancel anytime
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ feature, index, hoveredIndex, setHoveredIndex }: { feature: any; index: number; hoveredIndex: number | null; setHoveredIndex: (n: number | null) => void }) => {
  return (
    <motion.div
      onHoverStart={() => setHoveredIndex(index)}
      onHoverEnd={() => setHoveredIndex(null)}
      whileHover={{ y: -12, scale: 1.02 }}
      className="relative group h-full"
    >
      <div className="relative p-10 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border-2 border-white/10 h-full overflow-hidden transition-all duration-500">
        {/* Animated gradient overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0`}
          animate={{ 
            opacity: hoveredIndex === index ? 0.12 : 0,
            scale: hoveredIndex === index ? 1.05 : 1
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Enhanced Shimmer effect */}
        {hoveredIndex === index && (
          <>
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(141, 236, 180, 0.2), transparent)',
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-3xl"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(141, 236, 180, 0.3)',
                  '0 0 40px rgba(141, 236, 180, 0.5)',
                  '0 0 20px rgba(141, 236, 180, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </>
        )}

        <div className="relative z-10">
          {/* Icon with enhanced effects */}
          <motion.div
            animate={{ 
              rotate: hoveredIndex === index ? [0, -8, 8, 0] : 0,
              scale: hoveredIndex === index ? 1.1 : 1
            }}
            transition={{ duration: 0.6, type: "spring" }}
            className="mb-8"
          >
            <div 
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center relative shadow-2xl`}
              style={{
                boxShadow: hoveredIndex === index ? `0 20px 40px ${feature.color}40` : '0 10px 30px rgba(0,0,0,0.3)'
              }}
            >
              {/* support either a lucide icon component or an SVG path string */}
              {typeof feature.icon === 'string' ? (
                <motion.img 
                  src={feature.icon} 
                  alt={feature.title + " icon"} 
                  className="w-10 h-10 object-contain"
                  animate={{ scale: hoveredIndex === index ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : (
                <motion.div
                  animate={{ scale: hoveredIndex === index ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                </motion.div>
              )}
              {hoveredIndex === index && (
                <>
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    animate={{
                      scale: [1, 1.8, 1],
                      opacity: [0.6, 0, 0.6],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ background: `radial-gradient(circle, ${feature.color}80, transparent)` }}
                  />
                  <motion.div
                    className="absolute -inset-1 rounded-2xl"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    style={{
                      background: `conic-gradient(from 0deg, transparent, ${feature.color}60, transparent)`,
                      filter: 'blur(8px)'
                    }}
                  />
                </>
              )}
            </div>
          </motion.div>

          {/* Title */}
          <motion.h3 
            className="text-3xl font-bold mb-4 text-white leading-tight"
            animate={{ 
              color: hoveredIndex === index ? '#8DECB4' : '#ffffff'
            }}
            transition={{ duration: 0.3 }}
          >
            {feature.title}
          </motion.h3>
          
          {/* Description */}
          <p className="text-gray-300 leading-relaxed mb-8 text-lg">
            {feature.description}
          </p>

          {/* Benefits */}
          <div className="space-y-2 mb-6">
            {feature.benefits.map((benefit: string, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="flex items-center gap-2 text-sm text-gray-500"
              >
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.gradient}`} />
                {benefit}
              </motion.div>
            ))}
          </div>

          {/* Enhanced Stat Badge */}
          <motion.div 
            className="flex items-baseline gap-3 pt-6 border-t-2 border-white/10 mt-auto"
            animate={{
              borderColor: hoveredIndex === index ? `${feature.color}40` : 'rgba(255,255,255,0.1)'
            }}
          >
            <motion.span 
              className={`text-4xl font-black bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}
              animate={{ scale: hoveredIndex === index ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {feature.stat}
            </motion.span>
            <span className="text-base text-gray-400 uppercase tracking-wider font-semibold">{feature.statLabel}</span>
          </motion.div>
        </div>

        {/* Enhanced Glowing border on hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{ border: `2px solid ${feature.color}` }}
          animate={{ 
            opacity: hoveredIndex === index ? 0.6 : 0,
            scale: hoveredIndex === index ? 1.02 : 1
          }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Corner accents */}
        {hoveredIndex === index && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-4 right-4 w-3 h-3 rounded-full"
              style={{ background: feature.color, boxShadow: `0 0 20px ${feature.color}` }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="absolute bottom-4 left-4 w-3 h-3 rounded-full"
              style={{ background: feature.color, boxShadow: `0 0 20px ${feature.color}` }}
            />
          </>
        )}
      </div>
    </motion.div>
  );
};

export default Features;