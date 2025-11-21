import { motion, useScroll, useTransform } from 'framer-motion';
import { DollarSign, Users, Zap, Shield, BarChart3, Activity, Sparkles, TrendingUp, Lock, Layers, Check, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

const Pricing = () => {
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'monthly' | 'yearly'>('monthly');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  // (removed unused 'opacity' transform)

  const pricingTiers = [
    {
      id: 0,
      name: "Prime",
      price: activeTab === 'monthly' ? 29 : 290,
      period: activeTab === 'monthly' ? '/month' : '/year',
      description: "Perfect for small teams starting to centralize applications",
      features: [
        "Basic App Orchestration",
        "Real-time Monitoring (up to 5 apps)",
        "Email Support",
        "Standard Security Protocols",
      ],
      highlighted: false,
      gradient: "from-[#8DECB4] to-[#41B06E]",
      color: "#8DECB4",
      cta: "Get Started",
      mostPopular: false,
    },
    {
      id: 1,
      name: "Elite",
      price: activeTab === 'monthly' ? 99 : 590,
      period: activeTab === 'monthly' ? '/month' : '/year',
      description: "Ideal for growing businesses optimizing workflows and insights",
      features: [
        "Advanced Orchestration & Automation",
        "AI-Powered Analytics (Unlimited apps)",
        "Priority Support",
        "Enhanced Security",
        "Customizable Reports",
        "API Access",
      ],
      highlighted: true,
      gradient: "from-[#41B06E] to-[#8DECB4]",
      color: "#41B06E",
      cta: "Start Free Trial",
      mostPopular: true,
    },
    {
      id: 2,
      name: "Enterprise",
      price: activeTab === 'monthly' ? "Custom" : "Custom",
      period: "",
      description: "Tailored for large organizations managing complex application ecosystems",
      features: [
        "Full Orchestration Suite",
        "Enterprise AI Insights & Predictive Analytics",
        "24/7 Dedicated Support",
        "SOC 2 Compliance & Enterprise-Grade Security",
        "Custom Integrations & On-Premise Deployment Options",
        "SLA Guarantee",
      ],
      highlighted: false,
      gradient: "from-[#8DECB4] to-[#41B06E]",
      color: "#8DECB4",
      cta: "Get in Touch",
      mostPopular: false,
    }
  ];

  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<{ payerName?: string; id?: string } | null>(null);
  const [customAmount, setCustomAmount] = useState<number | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTier !== null) {
        setSelectedTier(null);
        setPaymentSuccess(null);
        setCustomAmount(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedTier]);

  const comparisonFeatures = [
    {
      feature: "Core Orchestration",
      prime: true,
      elite: true,
      enterprise: true,
    },
    {
      feature: "Real-Time Monitoring",
      prime: "up to 5 apps",
      elite: "Unlimited",
      enterprise: "Unlimited + Custom",
    },
    {
      feature: "AI-Driven Analytics",
      prime: false,
      elite: true,
      enterprise: true,
    },
    {
      feature: "Smart Alerts",
      prime: false,
      elite: true,
      enterprise: true,
    },
    {
      feature: "Advanced Reporting",
      prime: false,
      elite: true,
      enterprise: true,
    },
    {
      feature: "API Integrations",
      prime: "Basic",
      elite: "Full",
      enterprise: "Custom",
    },
    {
      feature: "Support Level",
      prime: "Email",
      elite: "Priority",
      enterprise: "24/7 Dedicated",
    },
    {
      feature: "Security Compliance",
      prime: "Standard",
      elite: "Enhanced",
      enterprise: "SOC 2 & ISO",
    },
  ];

  return (
    <section id="pricing" ref={containerRef} className="relative min-h-screen bg-[#0B1120] pt-20 pb-12 md:py-20 overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Multiple Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ 
            backgroundColor: '#FFF5E0',
            y: y1 
          }}
          animate={{
            x: [0, 100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl"
          style={{ backgroundColor: '#8DECB4' }}
          animate={{
            x: [0, -60, 0],
            y: [0, 80, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{ 
            backgroundColor: '#41B06E',
            y: y2 
          }}
          animate={{
            x: [0, -80, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Subtle Grid Pattern with pulse */}
        <motion.div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: 'linear-gradient(#FFF5E0 0.5px, transparent 0.5px), linear-gradient(90deg, #8DECB4 0.5px, transparent 0.5px)',
            backgroundSize: '80px 80px',
          }}
          animate={{
            opacity: [0.02, 0.03, 0.02],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFF5E0] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Animated Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#8DECB4] to-transparent"
            style={{
              width: '100%',
              top: `${20 + i * 20}%`,
              opacity: 0.1,
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 0.15, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "linear",
            }}
          />
        ))}

        {/* Glowing Dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${10 + i * 12}%`,
              top: `${30 + (i % 3) * 20}%`,
              background: 'radial-gradient(circle, #FFF5E0, transparent)',
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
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
                alt="Pricing Plans" 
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
                    <DollarSign className="w-5 h-5" />
                    Select The Plans Which Are Suitable For You
                  </span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-snug tracking-tight"
              >
                Consistent Plans Greatest To Your Plans
                <motion.span 
                  className="block mt-3 text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-[#8DECB4] via-[#FFF5E0] to-[#41B06E] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                </motion.span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
              >
                Flexible plans designed for teams of all sizes, with no hidden fees and scalable features to grow with your business.
              </motion.p>

              {/* Floating Feature Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
              >
                {['No Hidden Fees', 'Flexible Plans', 'Free Trial', 'Scalable'].map((item, idx) => (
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

        {/* Pricing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-white/5 border border-white/10 rounded-full p-1 flex items-center gap-2">
            <button
              onClick={() => setActiveTab('monthly')}
              className={`px-6 py-2 rounded-full font-display font-semibold text-sm transition-all ${
                activeTab === 'monthly'
                  ? 'bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white shadow-lg shadow-[#8DECB4]/25'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setActiveTab('yearly')}
              className={`px-6 py-2 rounded-full font-display font-semibold text-sm transition-all ${
                activeTab === 'yearly'
                  ? 'bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white shadow-lg shadow-[#8DECB4]/25'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </motion.div>

        {/* Pricing Tiers Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredTier(index)}
              onHoverEnd={() => setHoveredTier(null)}
            >
              <motion.div
                className={`relative h-full p-8 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer transition-all duration-300 ${
                  tier.highlighted ? 'md:-mt-4 md:col-span-1 shadow-2xl shadow-[#8DECB4]/20 border-[#8DECB4]/30' : ''
                }`}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{
                  boxShadow: hoveredTier === index 
                    ? `0 20px 40px rgba(141, 236, 180, 0.15)` 
                    : tier.highlighted ? '0 20px 40px rgba(141, 236, 180, 0.2)' : '0 4px 20px rgba(0, 0, 0, 0.1)',
                }}
              >
                {/* Gradient overlay on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-0`}
                  animate={{ opacity: hoveredTier === index ? 0.05 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Shimmer effect */}
                {hoveredTier === index && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(141, 236, 180, 0.1), transparent)',
                    }}
                  />
                )}

                {/* Most Popular Badge */}
                {tier.mostPopular && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg"
                  >
                    Most Popular
                  </motion.div>
                )}

                {/* Icon */}
                <motion.div
                  className="relative mb-6 mx-auto"
                  animate={{
                    scale: hoveredTier === index ? 1.1 : 1,
                    rotate: hoveredTier === index ? [0, -5, 5, 0] : 0,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div 
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${tier.gradient} relative w-16 h-16 justify-center items-center`}
                    style={{
                      boxShadow: hoveredTier === index 
                        ? `0 10px 30px ${tier.color}40` 
                        : '0 4px 15px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <Users className="w-6 h-6 text-white" strokeWidth={2.5} />
                    {hoveredTier === index && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                        style={{
                          background: `radial-gradient(circle, ${tier.color}40, transparent)`,
                        }}
                      />
                    )}
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold mb-2 text-white text-center">
                  {tier.name}
                </h3>
                <p className="text-gray-400 text-center mb-6 font-sans">
                  {tier.description}
                </p>

                {/* Price */}
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredTier === index ? 1 : 0.7 }}
                    className="flex items-baseline justify-center gap-2 mb-2"
                  >
                    <span className={`text-5xl font-display font-bold bg-gradient-to-r ${tier.gradient} bg-clip-text text-transparent`}>
                      {tier.price}
                    </span>
                    <span className="text-sm text-gray-500">{tier.period}</span>
                  </motion.div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <motion.li
                      key={fIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: fIndex * 0.05 }}
                      className="flex items-center gap-3 text-gray-300 font-sans text-sm"
                    >
                      <Check className="w-4 h-4 text-[#8DECB4] flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  onClick={() => {
                      // If price is "Custom" or non-numeric, open the payment/contact modal
                      // so users can enter a custom amount and pay via PayPal.
                      setSelectedTier(tier.id);
                      setPaymentSuccess(null);
                      setCustomAmount(null);
                    }}
                  whileHover={{ scale: 1.05, boxShadow: `0 10px 25px ${tier.color}30` }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-display font-bold text-lg bg-gradient-to-r ${tier.gradient} text-white relative overflow-hidden group transition-all duration-300`}
                >
                  <span className="relative z-10">{tier.cta}</span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </motion.button>

                {/* Bottom accent */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.gradient}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredTier === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: 'left' }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold text-center mb-12 text-white">
            Compare <span className="bg-gradient-to-r from-[#8DECB4] to-[#41B06E] bg-clip-text text-transparent">Plans</span>
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-4 text-left font-display font-semibold text-white">Features</th>
                  {pricingTiers.map((tier) => (
                    <th key={tier.id} className={`p-4 text-center font-display font-semibold ${tier.highlighted ? 'text-[#8DECB4]' : 'text-white'}`}>
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feat, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="p-4 font-sans text-gray-300">{feat.feature}</td>
                    {pricingTiers.map((tier) => {
                      const value = feat[tier.name.toLowerCase() as keyof typeof feat];
                      const Icon = value === true ? Check : value === false ? X : null;
                      return (
                        <td key={tier.id} className="p-4 text-center">
                          {Icon ? <Icon className={`w-5 h-5 mx-auto ${value ? 'text-[#8DECB4]' : 'text-gray-500'}`} /> : <span className="text-sm text-gray-300 font-sans">{value}</span>}
                        </td>
                      );
                    })}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-display font-bold text-center mb-8 text-white">
            Trusted by Teams Worldwide
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { value: '10K+', label: 'Happy Customers' },
              { value: '99.99%', label: 'Uptime' },
              { value: '50ms', label: 'Avg Response' },
              { value: '24/7', label: 'Support' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10"
              >
                <motion.div
                  className="text-xl md:text-5xl font-display font-bold bg-gradient-to-r from-[#8DECB4] to-[#41B06E] bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm font-sans">{stat.label}</div>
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
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center backdrop-blur-xl bg-gradient-to-br from-[#FFF5E0]/10 via-[#8DECB4]/5 to-[#41B06E]/10 border border-[#8DECB4]/20"
        >
          {/* Animated background glow */}
          <motion.div
            className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-[#FFF5E0]/20 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#41B06E]/20 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />

          {/* Orbiting icons */}
          {[DollarSign, Users, Zap, Shield].map((Icon, index) => (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                delay: index * 5,
              }}
            >
              <motion.div
                style={{
                  x: Math.cos((index * Math.PI) / 2) * 150,
                  y: Math.sin((index * Math.PI) / 2) * 150,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
              >
                <Icon className="w-8 h-8 text-[#8DECB4]" />
              </motion.div>
            </motion.div>
          ))}

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-16 h-16 text-[#FFF5E0] mx-auto" />
            </motion.div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-white">
              Take Control of Your App Ecosystem & Experience AI-Powered Insights!
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto font-sans">
              Choose a plan and unlock intelligent, AI-driven orchestration for your business - no credit card needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(141, 236, 180, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                href="https://app.ctostapp.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full font-display font-bold text-lg bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white relative overflow-hidden group inline-flex items-center justify-center"
              >
                <span className="relative z-10">Try It Free</span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 0.06 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* PayPal modal / overlay when a tier is selected */}
        {selectedTier !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setSelectedTier(null); setPaymentSuccess(null); }} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-2xl mx-4 p-0 rounded-3xl overflow-hidden"
            >
              {/* Modal card with themed header */}
              <div className="relative bg-[#141E46] rounded-t-3xl p-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FFF5E0, #8DECB4)' }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2v20" stroke="#141E46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5 8h14" stroke="#141E46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#FFF5E0]">Complete your purchase</div>
                      <div className="text-sm text-[#8DECB4]">Secure checkout via PayPal</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedTier(null); setPaymentSuccess(null); setCustomAmount(null); }}
                    className="ml-auto w-9 h-9 rounded-lg flex items-center justify-center text-[#FFF5E0] hover:bg-white/5"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Decorative orbs */}
                <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full opacity-30 blur-2xl" style={{ background: '#8DECB4' }} />
                <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full opacity-20 blur-2xl" style={{ background: '#41B06E' }} />
              </div>

              <div className="bg-[#0B1120] p-6 rounded-b-3xl border border-white/6">
                {paymentSuccess ? (
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">Payment successful</h3>
                    <p className="text-gray-300 mb-4">Thanks {paymentSuccess.payerName || 'Customer'} — transaction <span className="font-mono">{paymentSuccess.id}</span></p>
                    <button
                      onClick={() => { setSelectedTier(null); setPaymentSuccess(null); }}
                      className="px-4 py-2 rounded bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-[#041022] font-bold"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-4">
                      <div className="text-sm text-[#8DECB4] font-semibold">{pricingTiers.find(t => t.id === selectedTier)?.name}</div>
                      <div className="text-3xl font-bold text-white">{typeof pricingTiers.find(t => t.id === selectedTier)?.price === 'number' ? `$${String(pricingTiers.find(t => t.id === selectedTier)?.price)}` : 'Custom amount'}</div>
                      <div className="text-sm text-gray-300">{pricingTiers.find(t => t.id === selectedTier)?.description}</div>

                      <div className="mt-4">
                        {(() => {
                          const tier = pricingTiers.find(t => t.id === selectedTier);
                          const isCustom = typeof tier?.price === 'string';

                          return (
                            <div className="space-y-4">
                              {isCustom && (
                                <div className="space-y-2">
                                  <label className="text-sm text-[#FFF5E0]">Enter custom amount (USD)</label>
                                  <input
                                    type="number"
                                    min={1}
                                    step="0.01"
                                    value={customAmount === null ? '' : String(customAmount)}
                                    onChange={(e) => setCustomAmount(e.target.value === '' ? null : Number(e.target.value))}
                                    className="w-full px-4 py-3 rounded-2xl border border-[#8DECB4]/20 bg-[#141E46] text-white outline-none"
                                    placeholder="e.g. 499.00"
                                  />
                                  <p className="text-xs text-[#8DECB4]">Enter the amount you want to pay for a custom Enterprise plan.</p>
                                </div>
                              )}

                              <div className="text-sm text-gray-400">You will be redirected to PayPal to complete a secure payment.</div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-[#141E46] to-[#0B1120] border border-white/6">
                      <div className="w-full">
                        <PayPalScriptProvider options={{ 'client-id': 'AVeQ1hG68zG-uGeJZspfImgRTOnIeLIa_kr1C0pLpQ4Saru73vj8AEsXnOe0A4ha4HMxRxD219559xRN', clientId: 'AVeQ1hG68zG-uGeJZspfImgRTOnIeLIa_kr1C0pLpQ4Saru73vj8AEsXnOe0A4ha4HMxRxD219559xRN', currency: 'USD' }}>
                          {(() => {
                            const tier = pricingTiers.find(t => t.id === selectedTier);
                            const amount = typeof tier?.price === 'number' ? tier.price : (customAmount ?? 0);
                            return amount > 0 ? (
                              <PayPalButtons
                                style={{ layout: 'vertical' }}
                                createOrder={(_data, actions) => {
                                  const tierLocal = pricingTiers.find(t => t.id === selectedTier);
                                  const finalAmount = typeof tierLocal?.price === 'number' ? tierLocal.price : amount;
                                  return actions.order.create({
                                    intent: 'CAPTURE',
                                    purchase_units: [
                                      {
                                        amount: { currency_code: 'USD', value: String(finalAmount) },
                                        description: tierLocal?.name,
                                      },
                                    ],
                                  });
                                }}
                                onApprove={async (data, actions) => {
                                  try {
                                    const details: any = await actions.order!.capture();
                                    const payerName = details?.payer?.name?.given_name || details?.payer?.name?.full_name || '';
                                    setPaymentSuccess({ payerName, id: data.orderID });
                                  } catch (err) {
                                    console.error('Capture error', err);
                                  }
                                }}
                                onCancel={() => {
                                  setSelectedTier(null);
                                }}
                                onError={(err) => {
                                  console.error('PayPal error', err);
                                }}
                              />
                            ) : (
                              <div className="text-center text-sm text-gray-400">Enter a valid amount above to proceed with PayPal.</div>
                            );
                          })()}
                        </PayPalScriptProvider>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Pricing;