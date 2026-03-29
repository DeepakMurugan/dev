import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => (
  <footer className="bg-gradient-to-b from-navy to-navy/95 border-t border-[hsl(215,30%,15%)] relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
    </div>

    <div className="container-main py-16 relative z-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <motion.a 
            href="#" 
            className="text-2xl font-bold text-white inline-block"
            whileHover={{ x: -5 }}
          >
            <span className="text-gradient-cyan">D</span>TechGrow
          </motion.a>
          <p className="text-sm text-[hsl(215,15%,50%)] mt-4 leading-relaxed hover:text-[hsl(215,15%,60%)] transition-colors">
We build high-performing websites for Businesses — focused on leads, sales, and measurable results.          </p>
          <motion.a
            href="#contact"
            whileHover={{ x: 5 }}
            className="inline-flex items-center gap-2 text-cyan text-sm font-semibold mt-4 hover:gap-3 transition-all"
          >
            Start your project <ArrowRight size={16} />
          </motion.a>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2.5">
            {["Services", "Solutions", "Process", "Results", "Testimonials", "FAQ"].map((l, i) => (
              <motion.li 
                key={l}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <a 
                  href={`#${l.toLowerCase()}`} 
                  className="text-sm text-[hsl(215,15%,50%)] hover:text-cyan hover:translate-x-1 transition-all inline-flex"
                >
                  {l}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Services</h4>
          <ul className="space-y-2.5">
            {["Website Development", "UI/UX Design", "SEO Optimization", "E-Commerce", "Mobile Design", "CRO"].map((s, i) => (
              <motion.li 
                key={s}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <span className="text-sm text-[hsl(215,15%,50%)] hover:text-cyan transition-colors cursor-default">{s}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-[hsl(215,15%,50%)] hover:text-cyan hover:gap-4 transition-all cursor-pointer">
              <Mail size={16} className="text-cyan flex-shrink-0" />
              hello@dtechgrow.com
            </li>
            <li className="flex items-center gap-3 text-sm text-[hsl(215,15%,50%)] hover:text-cyan hover:gap-4 transition-all cursor-pointer">
              <Phone size={16} className="text-cyan flex-shrink-0" />
              +91 98765 43210
            </li>
            <li className="flex items-start gap-3 text-sm text-[hsl(215,15%,50%)] hover:text-cyan transition-colors cursor-default">
              <MapPin size={16} className="text-cyan flex-shrink-0 mt-0.5" />
              Mumbai, Maharashtra, India
            </li>
          </ul>
        </motion.div>
      </div>
    </div>

    {/* Bottom divider */}
    <motion.div 
      className="border-t border-[hsl(215,30%,15%)]"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 0.6 }}
      style={{ originX: 0 }}
    />

    <div className="container-main py-6 relative z-10">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <p className="text-xs text-[hsl(215,15%,40%)] hover:text-[hsl(215,15%,50%)] transition-colors">
          © {new Date().getFullYear()} DTechGrow. All rights reserved. Designed for {new Date().getFullYear() === 2026 ? "premium conversions" : "growth"}.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-[hsl(215,15%,40%)] hover:text-cyan transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-[hsl(215,15%,40%)] hover:text-cyan transition-colors">Terms of Service</a>
        </div>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
