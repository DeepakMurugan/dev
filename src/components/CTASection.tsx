import { useState } from "react";
import { ArrowRight, PhoneCall, Send, Check } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const CTASection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi DTechGrow! I'm ${formData.name}. ${formData.message} | Email: ${formData.email} | Phone: ${formData.phone}`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(215,50%,8%)] via-[hsl(215,45%,10%)] to-[hsl(215,40%,14%)]" />
      {/* Animated background blobs */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-gradient-to-br from-cyan/10 to-cyan/5 blur-3xl"
      />
      <div className="absolute inset-0">
        <div className="absolute top-40 left-10 w-72 h-72 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
      </div>

      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - CTA text */}
          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1]">
                Ready to{" "}
                <span className="font-display italic text-gradient-cyan inline-block">Scale</span>
                <br />
                Your Business?
              </h2>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[hsl(215,15%,55%)] mt-6 max-w-xl text-lg leading-relaxed"
            >
              Let's build a website that doesn't just look great — it generates revenue. Book your free strategy call today and see why 100+ Indian businesses trust us.
            </motion.p>

            <motion.ul 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 space-y-3"
            >
              {["✓ 100% conversion-focused", "✓ Zero hidden fees", "✓ Results within 90 days"].map((item, i) => (
                <motion.li 
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm text-cyan"
                >
                  <Check size={18} className="flex-shrink-0" /> {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold rounded-lg bg-gradient-to-r from-cyan to-cyan-light text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300 btn-premium"
              >
                Get a Free Strategy Call <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="tel:+919876543210"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-lg border border-[hsl(215,30%,25%)] text-white hover:border-cyan hover:text-cyan hover:shadow-lg hover:shadow-cyan/20 transition-all duration-300"
              >
                <PhoneCall size={18} /> Call Now
              </motion.a>
            </motion.div>
          </AnimatedSection>

          {/* Right - Contact Form */}
          <AnimatedSection delay={0.15}>
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-navy-light to-navy-light/50 border border-[hsl(215,30%,22%)] hover:border-cyan/30 space-y-5 shadow-2xl shadow-cyan/10 hover:shadow-cyan/20 transition-all duration-300 group"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <motion.h3 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-2xl font-bold text-white mb-1"
                >
                  Get Your Free Audit
                </motion.h3>
                <p className="text-sm text-[hsl(215,15%,50%)]">Fill in the form and we'll get back within 2 hours.</p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative z-10"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[hsl(215,45%,12%)] border border-[hsl(215,30%,22%)] text-white text-sm placeholder:text-[hsl(215,15%,40%)] focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 transition-all duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="relative z-10"
              >
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  maxLength={255}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[hsl(215,45%,12%)] border border-[hsl(215,30%,22%)] text-white text-sm placeholder:text-[hsl(215,15%,40%)] focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 transition-all duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="relative z-10"
              >
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  maxLength={15}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[hsl(215,45%,12%)] border border-[hsl(215,30%,22%)] text-white text-sm placeholder:text-[hsl(215,15%,40%)] focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 transition-all duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="relative z-10"
              >
                <textarea
                  placeholder="Tell us about your project..."
                  rows={3}
                  maxLength={1000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[hsl(215,45%,12%)] border border-[hsl(215,30%,22%)] text-white text-sm placeholder:text-[hsl(215,15%,40%)] focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 transition-all duration-300 resize-none"
                />
              </motion.div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-lg bg-gradient-to-r from-cyan to-cyan-light text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300 btn-premium"
              >
                {submitted ? (
                  <>
                    <Check size={18} /> Message Sent!
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </motion.button>
            </motion.form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
