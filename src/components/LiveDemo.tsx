import { motion } from 'framer-motion';
import { Activity, Database, Server, Globe } from 'lucide-react';
import { useState } from 'react';

const LiveDemo = () => {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  const nodes = [
    { icon: Database, label: 'Database', position: { top: '20%', left: '20%' }, color: 'bg-blue-500' },
    { icon: Server, label: 'API Server', position: { top: '20%', right: '20%' }, color: 'bg-purple-500' },
    { icon: Globe, label: 'CDN', position: { bottom: '20%', left: '20%' }, color: 'bg-green-500' },
    { icon: Activity, label: 'Analytics', position: { bottom: '20%', right: '20%' }, color: 'bg-orange-500' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-cream to-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
            See It <span className="text-gradient">In Action</span>
          </h2>
          <p className="text-xl text-navy/70 max-w-2xl mx-auto">
            Interactive demo showing how CTOST orchestrates your entire application ecosystem in real-time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto h-96 glassmorphic rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-green-dark/5" />

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="relative w-32 h-32"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-light to-green-dark shadow-glow-lg flex items-center justify-center">
                <Activity className="w-16 h-16 text-white" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-green-light/30 blur-xl"
              />
            </motion.div>
          </div>

          {nodes.map((node, index) => (
            <motion.div
              key={index}
              className="absolute"
              style={node.position}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.2 }}
              onHoverStart={() => setActiveNode(index)}
              onHoverEnd={() => setActiveNode(null)}
            >
              <div className={`w-20 h-20 rounded-2xl ${node.color} shadow-lg flex items-center justify-center cursor-pointer`}>
                <node.icon className="w-10 h-10 text-white" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: activeNode === index ? 1 : 0, y: activeNode === index ? 0 : 10 }}
                className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-navy text-white px-3 py-1 rounded-lg text-sm font-medium"
              >
                {node.label}
              </motion.div>

              <svg className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none">
                <motion.line
                  x1="0"
                  y1="0"
                  x2={index % 2 === 0 ? '200' : '-200'}
                  y2={index < 2 ? '100' : '-100'}
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: activeNode === index ? 1 : 0.3 }}
                  transition={{ duration: 0.5 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8DECB4" />
                    <stop offset="100%" stopColor="#41B06E" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          ))}

          <div className="absolute bottom-6 left-6 right-6 glassmorphic rounded-2xl p-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-navy font-medium">All Systems Operational</span>
              </div>
              <div className="flex space-x-4 text-navy/70">
                <span>Latency: 12ms</span>
                <span>CPU: 23%</span>
                <span>Memory: 1.2GB</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-navy/70 mb-6">Hover over nodes to see connections • Real-time monitoring active</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-green-dark text-green-dark rounded-full font-bold hover:bg-green-dark/10 transition-colors"
          >
            Try Full Demo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveDemo;
