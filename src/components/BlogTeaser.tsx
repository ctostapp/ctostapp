import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const BlogTeaser = () => {
  const posts = [
    {
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Engineering',
      title: 'Building Resilient Microservices at Scale',
      excerpt: 'Learn how to architect microservices that can handle millions of requests per day.',
      date: 'Jan 15, 2025',
      readTime: '8 min read',
    },
    {
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'AI/ML',
      title: 'The Future of AI-Powered Application Management',
      excerpt: 'Exploring how artificial intelligence is transforming DevOps and application monitoring.',
      date: 'Jan 12, 2025',
      readTime: '6 min read',
    },
    {
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Best Practices',
      title: '10 Tips for Zero-Downtime Deployments',
      excerpt: 'Master the art of deploying applications without impacting your users.',
      date: 'Jan 10, 2025',
      readTime: '5 min read',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FFF5E0 0%, #8DECB4 50%, #FFF5E0 100%)' }}>
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-96 h-96 bg-[#8DECB4]/50 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.25, 0.5, 0.25],
            x: [0, -100, 0],
            y: [0, 50, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-[#41B06E]/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.3, 0.15],
            rotate: [0, 360, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#141E46]/20 rounded-full blur-3xl"
        />
        
        {/* Floating particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -120, 0],
              x: [0, Math.sin(i) * 60, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
            className="absolute w-2 h-2 bg-gradient-to-br from-[#41B06E] to-[#8DECB4] rounded-full shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 12px rgba(141, 236, 180, 0.7)',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-[#141E46] mb-6"
            style={{ textShadow: '0 2px 4px rgba(20, 30, 70, 0.1)' }}
          >
            Latest from Our{' '}
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                textShadow: [
                  '0 0 20px rgba(141, 236, 180, 0.8)',
                  '0 0 40px rgba(65, 176, 110, 0.8)',
                  '0 0 20px rgba(141, 236, 180, 0.8)',
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="bg-gradient-to-r from-[#8DECB4] via-[#41B06E] to-[#8DECB4] bg-clip-text text-transparent bg-[length:200%_auto]"
            >
              Blog
            </motion.span>
          </motion.h2>
          <p className="text-xl text-[#141E46]/80 max-w-3xl mx-auto leading-relaxed">
            Insights, tutorials, and updates from the CTOST team, crafted with precision and passion.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ 
                y: -15,
                scale: 1.05,
                rotateY: 5,
                boxShadow: '0 30px 90px rgba(141, 236, 180, 0.3)',
              }}
              className="relative group cursor-pointer"
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm bg-white/90 border border-[#8DECB4]/30 transition-all duration-500">
                {/* Card overlay gradient */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: 'linear-gradient(135deg, rgba(141, 236, 180, 0.1) 0%, rgba(65, 176, 110, 0.1) 100%)',
                  }}
                />
                
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Image overlay for depth */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#141E46]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    // Removed invalid animate prop
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-[#41B06E] to-[#8DECB4] text-white rounded-full text-sm font-bold shadow-lg">
                    {post.category}
                  </div>
                </div>

                <div className="p-8 relative z-10">
                  <h3 className="text-2xl font-bold text-[#141E46] mb-4 group-hover:text-[#41B06E] transition-colors duration-300 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-[#141E46]/80 mb-6 line-clamp-2 leading-relaxed">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-[#141E46]/70 mb-6">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-[#41B06E]" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[#41B06E]" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ x: 8 }}
                    className="flex items-center space-x-3 text-[#41B06E] font-semibold"
                  >
                    <span>Read More</span>
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Enhanced border glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(141, 236, 180, 0.5)' }}
                />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ 
              scale: 1.08,
              boxShadow: '0 0 50px rgba(65, 176, 110, 0.6)',
              y: -5,
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(141, 236, 180, 0.3)',
                '0 0 30px rgba(65, 176, 110, 0.4)',
                '0 0 20px rgba(141, 236, 180, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative px-10 py-5 border-2 border-[#41B06E] text-[#41B06E] rounded-full font-bold text-lg overflow-hidden group hover:bg-[#41B06E] hover:text-white transition-all duration-300"
          >
            <span className="relative z-10">View All Articles</span>
            
            {/* Button shine effect */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogTeaser;