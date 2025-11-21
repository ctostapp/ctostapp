import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, BarChart3, Cpu } from 'lucide-react';
import { useState } from 'react';

const WhyCTOSTNew = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    { icon: Shield, title: '99.9% Uptime', description: 'Enterprise reliability...', stat: '99.9%', glowColor: 'rgba(141,236,180,0.3)' },
    { icon: Zap, title: 'Real-time Processing', description: 'Ultra-fast data...', stat: '<1ms', glowColor: 'rgba(141,236,180,0.3)' },
    { icon: BarChart3, title: 'Advanced Analytics', description: 'AI analytics...', stat: '10x', glowColor: 'rgba(65,176,110,0.3)' },
    { icon: Cpu, title: 'Smart Automation', description: 'Continuous automation...', stat: '24/7', glowColor: 'rgba(65,176,110,0.3)' },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#0B1120]">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-24">
          <motion.h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-center" style={{ color: '#FFF5E0', letterSpacing: '-0.01em' }}>
            Why Do You <motion.span className="inline-block relative" style={{ background: 'linear-gradient(135deg,#8DECB4 0%,#41B06E 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Select CTOST?
            </motion.span>
          </motion.h2>

          <motion.div className="max-w-2xl mx-auto leading-relaxed text-center text-base md:text-lg font-display" style={{ color: '#FFF5E0', opacity: 0.95 }}>
            <p className="mb-4">We help teams easily manage, monitor, and optimize their apps with real-time insights and smart automation.</p>
            <h4 className="font-semibold text-lg mb-2" style={{ color: '#FFF5E0' }}>Built for Modern Teams</h4>
            <p style={{ color: '#FFF5E0', opacity: 0.75 }}>Designed for forward-thinking teams that demand precision, innovation, and efficiency.</p>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} onHoverStart={() => setHoveredIndex(index)} onHoverEnd={() => setHoveredIndex(null)} className="relative group">
              <div className="relative rounded-2xl p-8 h-full backdrop-blur-xl overflow-hidden" style={{ background: 'rgba(255,245,224,0.03)', border: '1px solid rgba(141,236,180,0.1)' }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ background: 'rgba(141,236,180,0.1)' }}>
                  <feature.icon className="w-7 h-7" style={{ color: '#8DECB4' }} />
                </div>
                <div className="text-4xl font-bold mb-4" style={{ background: 'linear-gradient(135deg,#8DECB4 0%,#41B06E 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{feature.stat}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#FFF5E0' }}>{feature.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#FFF5E0', opacity: 0.65 }}>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <Link to="/pricing" className="inline-block">
            <button className="px-10 py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-[#041022]">Discover The Features</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyCTOSTNew;
