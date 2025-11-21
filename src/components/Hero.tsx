import { motion } from 'framer-motion';
import { ArrowRight, Zap, TrendingUp, Brain } from 'lucide-react';
import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { FloatingGeometry, ParticleField, GlowingOrbs, WaveGrid } from './3d/SimpleBackground';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Wise App Utilise ';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-start justify-center overflow-visible bg-[#0B1120]">
      {/* Beautiful 3D Background */}
      <div className="absolute inset-0 opacity-30">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#8DECB4" />
            <pointLight position={[-10, -10, 5]} intensity={0.8} color="#41B06E" />
            <spotLight position={[0, 15, 10]} intensity={1.5} color="#8DECB4" angle={0.5} />
            
            <FloatingGeometry />
            <ParticleField />
            <GlowingOrbs />
            <WaveGrid />
          </Canvas>
        </Suspense>
      </div>

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 via-transparent to-[#0B1120]/80" />

      <div className="relative z-10 w-full px-6 lg:px-20 py-6 lg:py-12 mt-24 md:mt-32 lg:mt-36">
  {/* allow the hero area to expand so the right-side image can grow larger */}
          <div className="max-w-none mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* LEFT SIDE - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left mt-12 md:mt-12 lg:-mt-8"
            >
              {/* Professional Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6"
              >
                <span className="text-white block mb-3">{typedText}</span>
                <span className="block text-[#8DECB4] drop-shadow-[0_0_20px_rgba(141,236,180,0.6)]" style={{
                  textShadow: '0 0 30px rgba(141,236,180,0.6)'
                }}>
                  with Analytics
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-[#8DECB4] ml-2"
                >
                  |
                </motion.span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xs md:text-lg text-gray-300 mb-8 leading-relaxed max-w-xl"
              >
                
Coordinate to track your complete application ecosystem with AI-driven intelligence. Enjoy uninterrupted performance, 99.9% availability, and instant analytics that empower smarter strategies, refine processes, and boost operational efficiency.

              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 mb-10"
              >
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(141,236,180,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  href="https://app.ctostapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-3.5 bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-[#141E46] rounded-xl font-display font-bold text-base shadow-xl relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started Free
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.a>

                {/* View Demo button removed as requested */}
              </motion.div>

              {/* Small Stats - Left Side Below Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="flex gap-4 flex-wrap"
              >
                {[
                  { icon: Zap, value: '99.9%', label: 'Uptime', color: '#FFF5E0', glow: 'rgba(255,245,224,0.6)' },
                  { icon: TrendingUp, value: '10x', label: 'Faster', color: '#8DECB4', glow: 'rgba(141,236,180,0.6)' },
                  { icon: Brain, value: '100+', label: 'Apps', color: '#41B06E', glow: 'rgba(65,176,110,0.6)' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="backdrop-blur-xl bg-white/5 border border-[#8DECB4]/20 rounded-lg px-4 py-2.5 shadow-lg relative overflow-hidden group cursor-pointer flex items-center gap-2.5"
                  >
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                      style={{ backgroundColor: stat.color }}
                    />
                    <stat.icon 
                      className="w-5 h-5 relative z-10 flex-shrink-0" 
                      style={{ 
                        color: stat.color,
                        filter: `drop-shadow(0 0 8px ${stat.glow})`
                      }} 
                    />
                    <div className="relative z-10">
                      <div className="text-lg font-bold text-white leading-none mb-0.5">{stat.value}</div>
                      <div className="text-xs text-gray-400 leading-none">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE - LARGE Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="relative flex items-center justify-center lg:justify-end mt-16 md:mt-16"
            >
                 <div className="relative w-full max-w-none lg:max-w-[4000px]">
                {/* Main animated glow */}
                <motion.div
                  className="absolute -inset-16 rounded-full blur-3xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(141,236,180,0.4), rgba(65,176,110,0.3), transparent)',
                  }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0.7, 0.5],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Secondary glow */}
                <motion.div
                  className="absolute -inset-20 rounded-full blur-3xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(65,176,110,0.3), transparent)',
                  }}
                  animate={{
                    scale: [1.3, 1, 1.3],
                    opacity: [0.4, 0.6, 0.4],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
                
                {/* Image with animations */}
                <motion.div
                  className="relative"
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.img
                    src="/pic/hh1.webp"
                    alt="CTOST Dashboard"
                    initial={{ scale: 1.6 }}
                    animate={{ scale: 1.6 }}
                    className="relative z-10 drop-shadow-2xl rounded-2xl object-cover mx-auto w-full h-auto max-w-none"
                    style={{
                      transformOrigin: 'center',
                      filter: 'drop-shadow(0 30px 60px rgba(141,236,180,0.35))',
                    }}
                  />
                  
                  {/* Floating particles around image */}
                  <motion.div
                    className="absolute top-20 -right-10 w-6 h-6 rounded-full bg-[#8DECB4] shadow-lg"
                    style={{ boxShadow: '0 0 30px rgba(141,236,180,1)' }}
                    animate={{
                      y: [0, -40, 0],
                      x: [0, 15, 0],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    className="absolute bottom-40 -left-12 w-5 h-5 rounded-full bg-[#41B06E] shadow-lg"
                    style={{ boxShadow: '0 0 30px rgba(65,176,110,1)' }}
                    animate={{
                      y: [0, 25, 0],
                      x: [0, -15, 0],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  />
                  <motion.div
                    className="absolute top-1/2 -left-16 w-4 h-4 rounded-full bg-[#FFF5E0] shadow-lg"
                    style={{ boxShadow: '0 0 25px rgba(255,245,224,1)' }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  />
                </motion.div>

                {/* Animated light rays */}
                <motion.div
                  className="absolute top-1/4 -left-32 w-2 h-60 bg-gradient-to-b from-transparent via-[#8DECB4]/40 to-transparent rotate-12"
                  animate={{
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute bottom-1/4 -right-32 w-2 h-48 bg-gradient-to-b from-transparent via-[#41B06E]/40 to-transparent -rotate-12"
                  animate={{
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-7 h-12 border-2 border-[#8DECB4]/60 rounded-full flex items-start justify-center p-2 backdrop-blur-sm bg-white/5">
            <motion.div
              className="w-2 h-2 bg-[#8DECB4] rounded-full shadow-lg"
              style={{ boxShadow: '0 0 15px rgba(141,236,180,1)' }}
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
      
    </section>
  );
};

export default Hero;
