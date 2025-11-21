import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';

const ContactPage = () => {
  // Formspree hook (replace the form ID with your Formspree form id)
  const [state, handleSubmitFormspree] = useForm('xvgdoqgg');

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Note: Formspree controls submission. Email routing is configured in the
  // Formspree dashboard (make sure this form ID is configured to send to
  // contact@ctostapp.com).

  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (state && state.succeeded) {
      setShowSuccess(true);
      // Reset form
      if (formRef.current) {
        formRef.current.reset();
      }
      // Hide success message after 5 seconds
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state && state.succeeded]);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-[#0B1120] pt-20 md:pt-32 pb-20 overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Multiple Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ 
            backgroundColor: '#8DECB4',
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
          style={{ backgroundColor: '#41B06E' }}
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
            backgroundImage: 'linear-gradient(#8DECB4 0.5px, transparent 0.5px), linear-gradient(90deg, #8DECB4 0.5px, transparent 0.5px)',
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
            className="absolute w-1 h-1 bg-[#8DECB4] rounded-full"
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
              background: 'radial-gradient(circle, #8DECB4, transparent)',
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
                alt="Contact Us" 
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
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-8"
              >
                <span className="px-8 py-3 rounded-full text-sm font-bold bg-[#0B1120]/80 text-[#8DECB4] border-2 border-[#8DECB4]/30 inline-flex items-center gap-3 backdrop-blur-xl shadow-lg shadow-[#8DECB4]/10">
                  <Sparkles className="w-5 h-5" />
                  CONNECT WITH US
                </span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-snug tracking-tight"
              >
                Let's Build Something
                <motion.span 
                  className="block mt-3 text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-[#8DECB4] via-[#FFF5E0] to-[#41B06E] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  Amazing Together
                </motion.span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-base md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
              >
                Whether you're ready to dive in or just have questions, our team is here to help you every step of the way.
              </motion.p>

              {/* Floating Feature Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-4 mt-10"
              >
                {['24/7 Support', 'Personalized Demos', 'Quick Response', 'Secure Contact'].map((item, idx) => (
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

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl overflow-hidden group"
          >
            {/* Subtle gradient overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#8DECB4]/5 to-[#41B06E]/5 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            
            <h2 className="text-lg md:text-2xl font-display font-bold mb-6 text-white relative z-10">Send us a message</h2>
            
            {/* Success message banner */}
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#8DECB4]/20 to-[#41B06E]/20 border border-[#8DECB4]/30 text-white relative z-10"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="flex-shrink-0"
                  >
                    <svg className="w-6 h-6 text-[#8DECB4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <div>
                    <p className="font-semibold text-[#8DECB4]">Successfully sent!</p>
                    <p className="text-sm text-gray-300">We've received your message and will get back to you soon.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmitFormspree} className="space-y-6 relative z-10">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full px-4 py-3 rounded-2xl border border-white/20 focus:border-[#8DECB4] focus:ring-2 focus:ring-[#8DECB4]/20 outline-none transition-all bg-white/10 backdrop-blur-sm text-white placeholder-gray-500"
                    placeholder="What's your name?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-2xl border border-white/20 focus:border-[#8DECB4] focus:ring-2 focus:ring-[#8DECB4]/20 outline-none transition-all bg-white/10 backdrop-blur-sm text-white placeholder-gray-500"
                    placeholder="your@email.com"
                    required
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Company (Optional)</label>
                  <input
                    type="text"
                    name="company"
                    className="w-full px-4 py-3 rounded-2xl border border-white/20 focus:border-[#8DECB4] focus:ring-2 focus:ring-[#8DECB4]/20 outline-none transition-all bg-white/10 backdrop-blur-sm text-white placeholder-gray-500"
                    placeholder="Where do you work?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Your Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-2xl border border-white/20 focus:border-[#8DECB4] focus:ring-2 focus:ring-[#8DECB4]/20 outline-none transition-all resize-none bg-white/10 backdrop-blur-sm text-white placeholder-gray-500"
                    placeholder="Tell us about your project or how we can help..."
                    required
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(141, 236, 180, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={state.submitting}
                  className="w-full px-6 py-4 rounded-2xl font-display font-bold text-lg bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-60"
                >
                  <Send className="w-5 h-5" />
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Email Card */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg group cursor-pointer overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#8DECB4]/5 to-[#41B06E]/5 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10 flex items-start gap-4">
                <motion.div 
                  className="p-3 rounded-xl bg-gradient-to-br from-[#8DECB4] to-[#41B06E] flex-shrink-0"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Mail className="w-6 h-6 text-white" />
                </motion.div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-lg mb-2 text-white">Email Us</h3>
                  <p className="text-gray-300 mb-1 break-words">contact@ctostapp.com</p>
                  <p className="text-gray-500 text-sm">For general inquiries</p>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg group cursor-pointer overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#41B06E] to-[#8DECB4]/5 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10 flex items-start gap-4">
                <motion.div 
                  className="p-3 rounded-xl bg-gradient-to-br from-[#41B06E] to-[#8DECB4] flex-shrink-0"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Phone className="w-6 h-6 text-white" />
                </motion.div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-lg mb-2 text-white">Call Us</h3>
                  <p className="text-gray-300 mb-1">+12315501090</p>
                  <p className="text-gray-500 text-sm">Mon-Fri 9am-6pm PST</p>
                </div>
              </div>
            </motion.div>

            {/* Location Card with Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#8DECB4]/5 opacity-20"
                animate={{ opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="relative z-10 flex items-start gap-4 mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#8DECB4] to-[#41B06E] flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg mb-1 text-white">Visit Us</h3>
                  <p className="text-gray-300 text-sm">600 California St</p>
                  <p className="text-gray-300 text-sm">San Francisco, CA 94108</p>
                </div>
              </div>
              {/* Embedded Google Map */}
              <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-md">
                <div className="absolute inset-0 bg-black/20 z-10"></div>
                <iframe
                  src="https://www.google.com/maps?q=600+California+St+San+Francisco+CA+94108&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'brightness(0.8) contrast(1.1)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location Map"
                  className="relative z-0"
                />
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative bg-gradient-to-br from-[#141E46] to-[#1a2859] p-8 rounded-3xl text-white shadow-2xl overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#8DECB4]/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="inline-block mb-4"
                >
                  <Sparkles className="w-12 h-12 mx-auto text-[#8DECB4]" />
                </motion.div>
                <h3 className="font-display font-bold text-xl mb-3">Ready to Transform?</h3>
                <p className="text-gray-300 mb-6 text-sm">
                  Schedule a personalized demo to see CTOST in action.
                </p>
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(141, 236, 180, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  href="https://app.ctostapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full font-display font-bold bg-gradient-to-r from-[#8DECB4] to-[#41B06E] text-[#141E46] shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center"
                >
                  Schedule Demo
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;