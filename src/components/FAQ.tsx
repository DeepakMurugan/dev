import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const faqs = [
  {
    q: "How much does a website cost?",
    a: "Pricing depends on your business goals, features, and growth requirements. Most clients invest based on the results they want — not just the website. We focus on ROI, building websites designed to generate leads and sales. Get a free audit and we’ll recommend the best solution for your business.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Most projects are delivered within 7-14 business days. Complex projects with custom features may take 3-4 weeks. We always provide a clear timeline upfront.",
  },
  {
    q: "Do you offer SEO services?",
a: "Yes, every website we build is SEO-optimized from day one. We also offer ongoing SEO services tailored to your business goals and competition level. ",  },
  {
   q: "What if I'm not satisfied with the design?",
a: "We involve you at every stage of the design process — from initial concepts to final delivery. You can request revisions based on your feedback, and we refine the design until it aligns with your vision and business goals. Our priority is delivering a website you’re confident to launch.", },
  {
    q: "Do you provide website maintenance?",
    a: "Absolutely. We offer maintenance packages starting at ₹5,000/month that include hosting, updates, security monitoring, backups, and priority support.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes, we specialize in website redesigns. We'll audit your current site, identify conversion bottlenecks, and rebuild it for maximum performance and revenue.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-secondary/30 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      
      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection>
            <SectionLabel label="❓ FAQ" />
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4 leading-tight"
            >
              Got{" "}
              <span className="font-display italic text-gradient-cyan inline-block">Questions?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground mb-6 text-lg leading-relaxed"
            >
              Everything you need to know about working with DTechGrow. Can't find what you're looking for?
            </motion.p>
            <motion.a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-cyan to-cyan-light text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300 btn-premium"
            >
              Chat on WhatsApp
            </motion.a>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group border border-border rounded-xl overflow-hidden bg-gradient-to-br from-card to-card/50 hover:border-cyan/40 hover:shadow-lg hover:shadow-cyan/10 transition-all duration-300"
                >
                  <motion.button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left group-hover:bg-cyan/5 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <HelpCircle size={18} className="text-cyan flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="font-semibold text-foreground text-sm pr-4">
                        {faq.q}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: openIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown
                        size={18}
                        className="text-muted-foreground flex-shrink-0 group-hover:text-cyan transition-colors"
                      />
                    </motion.div>
                  </motion.button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-border/50"
                      >
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.15 }}
                          className="px-5 py-5 text-sm text-muted-foreground leading-relaxed"
                        >
                          {faq.a}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
