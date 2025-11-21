import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Workflow, Eye, BarChart2, Zap, Sparkles, ArrowRight } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Workflow,
      title: 'Orchestration',
      description: 'Effortlessly unify and automate your services, microservices, and workflows through intelligent AI-driven orchestration that ensures consistency, agility, and seamless scalability.',
      iconBg: 'from-[#8DECB4] to-[#41B06E]',
      color: '#8DECB4',
      image: '/pic/2.svg',
    },
    {
      icon: Eye,
      title: 'Monitoring',
      description: 'Gain continuous, real-time visibility into every application component with proactive alerts, detailed performance metrics, and complete system health transparency 24/7.',
      iconBg: 'from-[#FFF5E0] to-[#8DECB4]',
      color: '#FFF5E0',
      image: '/pic/3.svg',
    },
    {
      icon: BarChart2,
      title: 'Analytics',
      description: 'Leverage advanced AI analytics to uncover deep operational insights, forecast potential disruptions, and drive smarter, data-backed decisions for continuous improvement.',
      iconBg: 'from-[#41B06E] to-[#8DECB4]',
      color: '#41B06E',
      image: '/pic/4.svg',
    },
    {
      icon: Zap,
      title: 'Optimization',
      description: 'Empower your infrastructure with autonomous performance tuning that minimizes costs, enhances resource utilization, and maximizes application efficiency effortlessly.',
      iconBg: 'from-[#8DECB4] to-[#FFF5E0]',
      color: '#8DECB4',
      image: '/pic/5.svg',
    },
    {
      icon: Sparkles,
      title: 'Benefits Illustration',
      description: 'Visualize a unified, AI-powered platform that simplifies management, strengthens performance, and accelerates innovation across your entire digital ecosystem.',
      iconBg: 'from-[#8DECB4] to-[#41B06E]',
      color: '#41B06E',
      image: '/pic/6.svg',
    },
  ];

  return (
    <section className="relative min-h-screen pt-20 pb-12 md:py-32 overflow-hidden bg-[#0B1120]">
      {/* Animated mesh background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#41B06E]/10 via-[#0B1120]/50 to-transparent"></div>
        
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-[#8DECB4]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.25, 0.1],
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FFF5E0]/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.3, 0.15],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#41B06E]/10 rounded-full blur-3xl"
        />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,245,224,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,245,224,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.sin(i * 0.5) * 50, 0],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: i % 3 === 0 ? '#8DECB4' : i % 3 === 1 ? '#FFF5E0' : '#41B06E',
              boxShadow: `0 0 10px ${i % 3 === 0 ? '#8DECB4' : i % 3 === 1 ? '#FFF5E0' : '#41B06E'}`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8DECB4]/20 to-[#41B06E]/20 border border-[#8DECB4]/30 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#8DECB4]" />
            <span className="text-[#FFF5E0] font-semibold text-xs tracking-wider uppercase">Powerful Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-5xl font-display font-bold mb-4 leading-tight text-center"
          >
            <span className="bg-gradient-to-r from-[#FFF5E0] via-[#8DECB4] to-[#FFF5E0] bg-clip-text text-transparent">
              Everything -in-One Advantages
            </span>
          </motion.h2>
          
          {/* Intro paragraph intentionally removed per update — individual benefit cards display the provided content. */}
        </motion.div>

  {/* Main Content Grid */}
  <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-stretch">
          {/* Left Side - Benefits Cards */}
          <div className="space-y-6 lg:space-y-0 lg:flex lg:flex-col lg:justify-between h-full">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100 
                }}
                className="group"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.02,
                    x: 10,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative"
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute -inset-1 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${benefit.color}60, ${benefit.color}30)`,
                    }}
                  />

                  <div className="relative bg-[#141E46]/80 backdrop-blur-xl border border-[#8DECB4]/20 rounded-2xl p-5 hover:border-[#8DECB4]/50 transition-all duration-300 overflow-hidden">
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      animate={{
                        background: [
                          `radial-gradient(circle at 0% 0%, ${benefit.color}10 0%, transparent 50%)`,
                          `radial-gradient(circle at 100% 100%, ${benefit.color}10 0%, transparent 50%)`,
                          `radial-gradient(circle at 0% 0%, ${benefit.color}10 0%, transparent 50%)`,
                        ],
                      }}
                      transition={{ duration: 8, repeat: Infinity }}
                    />

                    <div className="flex items-start gap-4 relative z-10">
                      {/* Icon */}
                        <motion.div
                          whileHover={{ rotate: [0, -8, 8, 0], scale: 1.03 }}
                          transition={{ duration: 0.45 }}
                          className="relative flex-shrink-0"
                        >
                        <div
                          className={`w-24 h-24 rounded-xl flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative z-50 p-4 transition-all duration-200 border border-white/6 bg-[#FFF5E0]`}
                        >
                          {benefit.image ? (
                            <img 
                              src={benefit.image} 
                              alt={`${benefit.title} icon`} 
                              className="w-16 h-16 object-contain"
                              style={{ filter: 'drop-shadow(0 8px 22px rgba(0,0,0,0.65))' }}
                            />
                          ) : (
                            <benefit.icon className="w-14 h-14" strokeWidth={2.5} style={{ color: '#141E46' }} />
                          )}
                        </div>
                        
                        {/* Icon pulse effect */}
                        <motion.div
                          animate={{
                            scale: [1, 1.06, 1],
                            opacity: [0.08, 0, 0.08],
                          }}
                          transition={{ duration: 5, repeat: Infinity }}
                          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${benefit.iconBg} blur-sm`}
                          style={{ pointerEvents: 'none', zIndex: 10 }}
                        />
                      </motion.div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-lg font-display font-bold text-[#FFF5E0] mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#FFF5E0] group-hover:to-[#8DECB4] group-hover:bg-clip-text transition-all duration-300">
                          {benefit.title}
                        </h3>
                        <p className="text-[#FFF5E0]/60 text-sm leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>

                    {/* Corner accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at top right, ${benefit.color} 0%, transparent 70%)`,
                      }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Right Side - Enhanced Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 80 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="relative hidden lg:flex items-center justify-center h-full"
          >
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {/* Outer glow rings */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.4, 0.2],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-r from-[#8DECB4]/30 via-[#41B06E]/30 to-[#8DECB4]/30 rounded-full blur-2xl"
              />

              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -inset-2 bg-gradient-to-br from-[#8DECB4]/20 to-[#41B06E]/20 rounded-3xl blur-xl"
              />

              {/* Main image container - full height to match the left column */}
              <div className="relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden border-2 border-[#8DECB4]/30 shadow-2xl bg-gradient-to-br from-[#141E46] to-[#0f1a3a]">
                {/* Matrix-style digital human image */}
                <img 
                  src="/pic/bene.webp" 
                  alt="AI-Powered Benefits Visualization" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    filter: 'contrast(1.15) brightness(1.1) saturate(1.2)',
                    mixBlendMode: 'screen',
                  }}
                />

                {/* Gradient overlays for seamless blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141E46]/90 via-transparent to-[#141E46]/50 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#41B06E]/10 via-transparent to-[#8DECB4]/10 pointer-events-none" />

                {/* Animated scan lines */}
                <motion.div
                  animate={{
                    y: ['-100%', '200%'],
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8DECB4]/20 to-transparent h-32 pointer-events-none"
                />

                {/* Corner accents with theme colors */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#8DECB4]/60 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#41B06E]/60 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#FFF5E0]/60 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#8DECB4]/60 rounded-br-lg" />

                {/* Floating data points with theme colors */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    className="absolute w-1 h-1 rounded-full"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                      backgroundColor: i % 3 === 0 ? '#8DECB4' : i % 3 === 1 ? '#FFF5E0' : '#41B06E',
                      boxShadow: `0 0 10px ${i % 3 === 0 ? '#8DECB4' : i % 3 === 1 ? '#FFF5E0' : '#41B06E'}`,
                    }}
                  />
                ))}
              </div>

              {/* Orbiting particles with theme colors */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 15 + i * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0"
                  style={{
                    transformOrigin: 'center',
                  }}
                >
                  <div 
                    className={`absolute w-3 h-3 rounded-full bg-gradient-to-r ${benefits[i].iconBg} shadow-lg`}
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `translate(-50%, -50%) translateX(${200 + i * 20}px)`,
                      boxShadow: `0 0 20px ${benefits[i].color}`,
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-24"
        >
          <Link to="/features" className="inline-block">
            <motion.button
            whileHover={{ 
              scale: 1.05,
              y: -5,
            }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-12 py-6 rounded-full font-bold text-lg overflow-hidden"
          >
            {/* Animated gradient background */}
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-[#41B06E] via-[#8DECB4] to-[#41B06E] bg-[length:200%_auto]"
            />

            {/* Glow effect */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-[#41B06E] via-[#8DECB4] to-[#41B06E] blur-xl opacity-50"
            />

            {/* Button content */}
            <span className="relative z-10 flex items-center gap-3 text-[#141E46] font-display font-extrabold">
              Uncover Key Benefits
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </span>

            {/* Shine effect */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF5E0]/40 to-transparent skew-x-12"
            />

            {/* Border */}
            <div className="absolute inset-0 rounded-full border-2 border-[#FFF5E0]/30" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;