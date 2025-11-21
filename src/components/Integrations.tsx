import { motion } from 'framer-motion';
import { Database, Cloud, Code, GitBranch, Shield, Zap } from 'lucide-react';

const Integrations = () => {
  const integrations = [
    { icon: Database, name: 'PostgreSQL', color: 'bg-blue-500' },
    { icon: Cloud, name: 'AWS', color: 'bg-orange-500' },
    { icon: Code, name: 'Docker', color: 'bg-cyan-500' },
    { icon: GitBranch, name: 'GitHub', color: 'bg-gray-800' },
    { icon: Shield, name: 'Auth0', color: 'bg-red-500' },
    { icon: Zap, name: 'Stripe', color: 'bg-purple-500' },
  ];

  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-light/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Seamless <span className="text-green-light">Integrations</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Connect with 100+ tools and services. Works with your existing stack.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative h-96">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="relative w-32 h-32"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-light to-green-dark shadow-glow-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CTOST</span>
                </div>
              </motion.div>
            </div>

            {integrations.map((integration, index) => {
              const angle = (index * 360) / integrations.length;
              const radius = 180;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={index}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                >
                  <div className={`w-20 h-20 ${integration.color} rounded-2xl shadow-xl flex items-center justify-center cursor-pointer group relative`}>
                    <integration.icon className="w-10 h-10 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white text-navy px-3 py-1 rounded-lg text-sm font-medium"
                  >
                    {integration.name}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-white/70 mb-6 text-lg">
              And 90+ more integrations available
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(142, 236, 180, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-green-light text-navy rounded-full font-bold text-lg"
            >
              View All Integrations
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
