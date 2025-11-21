import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plug, Brain, BarChart3, Sparkles, ArrowRight, CheckCircle, Zap, TrendingUp, Shield, Clock } from 'lucide-react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      icon: Plug,
      image: '/pic/12.svg',
      flowImage: '/pic/16.svg',
      title: "Connect Your Applications",
      description: "Effortlessly link every business application within a single, unified platform. Our system supports REST APIs, GraphQL, webhooks, and enterprise connectors",
      details: [
        "One-click integration for leading apps",
        "Custom API and connector builder",
        "Encrypted OAuth 2.0 authentication",
        "Instant, real-time data sync"
      ],
      accentColor: '#4A90E2',
      gradient: 'from-blue-400 to-cyan-500',
      stats: { label: "Apps Connected", value: "500+" }
    },
    {
      number: "02",
      icon: Brain,
      image: '/pic/13.svg',
      flowImage: '/pic/17.svg',
      title: "AI Analyzes & Learns",
      description: "Our intelligent AI engine continuously observes your ecosystem, identifying performance trends, workflow patterns, and efficiency gaps to ensure optimal operations.",
      details: [
        "Machine learning–driven behavior analysis",
        "Predictive issue and failure detection",
        "Workflow and usage pattern insights",
        "Smart anomaly recognition and alerts"
      ],
      accentColor: '#41B06E',
      gradient: 'from-green-400 to-emerald-500',
      stats: { label: "Data Points/sec", value: "1M+" }
    },
    {
      number: "03",
      icon: BarChart3,
      image: '/pic/14.svg',
      flowImage: '/pic/18.svg',
      title: "Visualize Insights",
      description: "Access a centralized analytics dashboard designed to simplify complex data into clear, actionable intelligence. Monitor health, performance",
      details: [
        "Fully customizable dashboard interface",
        "Live performance and health metrics",
        "Trend-based historical analytics",
        "Multi-layer visualization for deep insights"
      ],
      accentColor: '#5DADE2',
      gradient: 'from-sky-400 to-blue-500',
      stats: { label: "Metrics Tracked", value: "10K+" }
    },
    {
      number: "04",
      icon: Sparkles,
      image: '/pic/15.svg',
      flowImage: '/pic/19.svg',
      title: "Optimize & Improve",
      description: "Leverage AI-powered recommendations to streamline workflows, allocate resources effectively, and continuously enhance performance across your application landscape.",
      details: [
        "Intelligent automation suggestions",
        "Predictive maintenance notifications",
        "Smart cost and resource optimization",
        "Continuous performance improvement roadmap"
      ],
      accentColor: '#8DECB4',
      gradient: 'from-teal-400 to-green-500',
      stats: { label: "Efficiency Gain", value: "40%" }
    }
  ];

  const features = [
    { icon: Zap, label: "Lightning Fast", color: "#FFD700" },
    { icon: Shield, label: "Secure", color: "#4A90E2" },
    { icon: TrendingUp, label: "Scalable", color: "#41B06E" },
    { icon: Clock, label: "24/7 Support", color: "#8DECB4" }
  ];

  return (
    <div id="how-it-works" className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B1120 0%, #0F1629 25%, #0B1120 50%, #0F1629 75%, #0B1120 100%)' }}>
      {/* Enhanced Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: i % 4 === 0 ? '#4A90E2' : i % 4 === 1 ? '#41B06E' : i % 4 === 2 ? '#5DADE2' : '#8DECB4',
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Multiple Gradient Orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${300 + i * 50}px`,
            height: `${300 + i * 50}px`,
            background: `radial-gradient(circle, ${steps[i % 4].accentColor}40 0%, transparent 70%)`,
            left: `${(i * 25) % 100}%`,
            top: `${(i * 30) % 100}%`,
          }}
          animate={{
            x: [0, 60 * (i % 2 ? 1 : -1), 0],
            y: [0, 40 * (i % 2 ? -1 : 1), 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <motion.path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="#FFF5E0"
                strokeWidth="0.5"
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${15 + i * 20}%`,
              top: `${20 + (i % 2) * 60}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.div
              className="p-4 rounded-2xl backdrop-blur-sm"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              whileHover={{ scale: 1.2 }}
            >
              <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 container mx-auto px-6 pt-20 pb-12"
      >
        <motion.div className="text-center max-w-5xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full backdrop-blur-xl"
            style={{ 
              background: 'linear-gradient(135deg, rgba(74,144,226,0.2), rgba(65,176,110,0.2))',
              border: '2px solid rgba(255, 245, 224, 0.3)',
              boxShadow: '0 8px 32px rgba(74,144,226,0.3)'
            }}
            animate={{
              boxShadow: ['0 8px 32px rgba(74,144,226,0.3)', '0 8px 32px rgba(65,176,110,0.3)', '0 8px 32px rgba(74,144,226,0.3)'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-[#FFF5E0]" />
            </motion.div>
            <span className="text-sm font-bold text-[#FFF5E0] tracking-wider">INTELLIGENT WORKFLOW SYSTEM</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 text-center"
            style={{ 
              color: '#FFF5E0',
              letterSpacing: '-0.01em',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How We Manage
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl font-light max-w-4xl mx-auto leading-relaxed"
            style={{ color: '#FFF5E0', opacity: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Simple steps to turn your application ecosystem into an intelligent, self-optimizing powerhouse
          </motion.p>

          {/* Animated Stats Bar */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="px-6 py-4 rounded-2xl backdrop-blur-xl cursor-pointer"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: `2px solid ${step.accentColor}40`,
                }}
                whileHover={{ 
                  scale: 1.1,
                  background: 'rgba(255,255,255,0.15)',
                  border: `2px solid ${step.accentColor}`,
                }}
                onClick={() => setActiveStep(i)}
              >
                <div className="text-2xl font-bold" style={{ color: step.accentColor }}>
                  {step.stats.value}
                </div>
                <div className="text-xs text-[#FFF5E0] opacity-70">
                  {step.stats.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Interactive Steps Section */}
      <motion.div className="relative z-10 container mx-auto px-6 py-16">
        {/* Step Navigation */}
        <motion.div 
          className="flex justify-center gap-4 mb-16 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {steps.map((step, i) => (
            <motion.button
              key={i}
              onClick={() => setActiveStep(i)}
              className="px-6 py-3 rounded-full font-bold text-sm md:text-base transition-all"
              style={{
                background: activeStep === i ? step.accentColor : 'rgba(255,255,255,0.1)',
                color: activeStep === i ? '#FFF' : '#FFF5E0',
                border: `2px solid ${activeStep === i ? step.accentColor : 'transparent'}`,
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {step.number} · {step.title.split(' ')[0]}
            </motion.button>
          ))}
        </motion.div>

        {/* Active Step Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div
                  className="inline-flex items-center gap-3 px-5 py-2 rounded-full backdrop-blur-sm"
                  style={{ background: `${steps[activeStep].accentColor}20`, border: `2px solid ${steps[activeStep].accentColor}` }}
                >
                  <span className="text-lg font-black" style={{ color: steps[activeStep].accentColor }}>
                    STEP {steps[activeStep].number}
                  </span>
                </motion.div>

                <h2 className="text-4xl md:text-6xl font-display font-bold" style={{ color: '#FFF5E0', letterSpacing: '-0.02em' }}>
                  {steps[activeStep].title}
                </h2>

                <p className="text-xl leading-relaxed" style={{ color: '#FFF5E0', opacity: 0.85 }}>
                  {steps[activeStep].description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {steps[activeStep].details.map((detail, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 p-4 rounded-xl backdrop-blur-sm"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      whileHover={{ 
                        scale: 1.05, 
                        background: `${steps[activeStep].accentColor}20`,
                        border: `1px solid ${steps[activeStep].accentColor}`
                      }}
                    >
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: steps[activeStep].accentColor }} />
                      <span className="text-sm font-medium text-[#FFF5E0]">{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right: Enhanced Visual */}
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="relative w-full max-w-md aspect-square">
                  {/* Animated Rings */}
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-full"
                      style={{
                        border: `2px solid ${steps[activeStep].accentColor}`,
                        opacity: 0.2 - i * 0.05,
                      }}
                      animate={{
                        scale: [1 + i * 0.15, 1.2 + i * 0.15, 1 + i * 0.15],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ))}

                  {/* Center Circle */}
                  <motion.div
                    className="absolute inset-0 m-auto w-3/4 h-3/4 rounded-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${steps[activeStep].accentColor}, ${steps[activeStep].accentColor}40)`,
                      boxShadow: `0 0 100px ${steps[activeStep].accentColor}60`,
                    }}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <motion.div
                      className="relative z-10"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <motion.div
                        className="p-10 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}
                        whileHover={{ scale: 1.2 }}
                      >
                        {steps[activeStep].image ? (
                          <img 
                            src={steps[activeStep].image} 
                            alt={steps[activeStep].title}
                            className="w-20 h-20 object-contain"
                          />
                        ) : (
                          React.createElement(steps[activeStep].icon, { 
                            className: "w-20 h-20 text-white", 
                            strokeWidth: 2.5 
                          })
                        )}
                      </motion.div>
                    </motion.div>

                    {/* Orbiting Elements */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 rounded-full bg-white"
                        style={{
                          left: '50%',
                          top: '50%',
                          transformOrigin: `0 ${80 + i * 5}px`,
                        }}
                        animate={{
                          rotate: 360,
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Corner Accents */}
                  {[[0,0], [0,100], [100,0], [100,100]].map(([x, y], i) => (
                    <motion.div
                      key={i}
                      className="absolute w-16 h-16 rounded-full"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        background: `radial-gradient(circle, ${steps[activeStep].accentColor}, transparent)`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0.2, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Connection Flow Visualization */}
      <motion.div
        className="relative z-10 container mx-auto px-6 py-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.h3
          className="text-4xl md:text-5xl font-black text-center mb-16"
          style={{ color: '#FFF5E0' }}
        >
          Complete Integration Flow
        </motion.h3>

        <div className="relative">
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            {steps.map((_, i) => (
              i < steps.length - 1 && (
                <motion.line
                  key={i}
                  x1={`${(i + 1) * 20}%`}
                  y1="50%"
                  x2={`${(i + 2) * 20}%`}
                  y2="50%"
                  stroke={steps[i].accentColor}
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.3 }}
                />
              )
            ))}
          </svg>

          <div className="flex justify-between items-center relative z-10 flex-wrap md:flex-nowrap gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center flex-1"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <motion.div
                  className="w-32 h-32 rounded-3xl flex items-center justify-center mb-4 cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${step.accentColor}, ${step.accentColor}60)`,
                    boxShadow: `0 20px 60px ${step.accentColor}50`,
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10,
                    boxShadow: `0 30px 80px ${step.accentColor}80`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    y: { duration: 2, repeat: Infinity, delay: i * 0.3 },
                  }}
                >
                    {step.flowImage ? (
                      <img
                        src={step.flowImage}
                        alt={step.title}
                        className="w-12 h-12 object-contain"
                      />
                    ) : step.image ? (
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-12 h-12 object-contain"
                      />
                    ) : (
                      React.createElement(step.icon, { className: "w-12 h-12 text-white", strokeWidth: 2.5 })
                    )}
                </motion.div>
                
                <div className="text-center">
                  <p className="font-bold text-lg mb-1" style={{ color: step.accentColor }}>
                    {step.title.split(' ')[0]}
                  </p>
                  <p className="text-sm text-[#FFF5E0] opacity-70">
                    Step {step.number}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom CTA Section */}
      <motion.div
        className="relative z-10 container mx-auto px-6 py-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <a href="https://app.ctostapp.com/signin" target="_blank" rel="noopener noreferrer" className="inline-block">
          <motion.div
            className="inline-flex items-center gap-4 px-8 py-4 rounded-full cursor-pointer backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(74,144,226,0.3), rgba(141,236,180,0.3))',
              border: '2px solid rgba(255,255,255,0.3)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(74,144,226,0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xl font-bold text-[#FFF5E0]">Ready to get started?</span>
            <ArrowRight className="w-6 h-6 text-[#FFF5E0]" />
          </motion.div>
        </a>
      </motion.div>
    </div>
  );
};

export default HowItWorks;