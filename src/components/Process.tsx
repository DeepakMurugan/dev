import { MessageSquare, PenTool, Rocket, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Strategy & Planning",
    desc: "We dive deep into your business, competitors, and target audience to create a winning blueprint tailored for growth.",
    details: [
      "Market research",
      "Competitor analysis",
      "Growth roadmap"
    ],
    color: "from-cyan-100 to-white",
    border: "border-cyan/40"
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design & Development",
    desc: "Our team crafts a stunning, high-performance website with conversion optimization baked into every element.",
    details: [
      "Custom design",
      "Responsive build",
      "SEO optimization"
    ],
    color: "from-blue-100 to-white",
    border: "border-blue/40"
  },
  {
    icon: Rocket,
    step: "03",
    title: "Launch & Scale",
    desc: "We launch your site, set up analytics, and continuously optimize for maximum growth and ROI.",
    details: [
      "Performance testing",
      "Analytics setup",
      "Ongoing support"
    ],
    color: "from-green-100 to-white",
    border: "border-green/40"
  },
];

const Process = () => (
  <section id="process" className="section-padding bg-background relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute bottom-1/2 right-0 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
    </div>
    
    <div className="container-main relative z-10">
      <AnimatedSection className="text-center mb-16">
        <SectionLabel label="📋 Our Process" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mt-2"
        >
          From Idea to{" "}
          <span className="font-display italic text-gradient-cyan inline-block">Revenue</span> in 3 Steps
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-premium-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
        >
          A proven, transparent process that takes your business from concept to cash-generating website.
        </motion.p>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className={`group relative text-left p-7 rounded-2xl border ${s.border} bg-white hover:shadow-2xl hover:shadow-cyan/10 transition-all duration-300 h-full`}
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 border ${s.border} bg-white/90 shadow-sm group-hover:shadow-lg transition-all duration-300 relative z-10`}
              >
                <s.icon size={24} className="text-cyan" />
              </motion.div>

              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-xs font-bold text-cyan tracking-widest uppercase mb-3 block"
              >
                Step {s.step}
              </motion.span>

              <motion.h3 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-xl font-bold text-foreground mb-2"
              >
                {s.title}
              </motion.h3>

              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm text-muted-foreground leading-relaxed mb-6"
              >
                {s.desc}
              </motion.p>

              {/* Details list */}
              <motion.ul 
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
                className="text-left space-y-2 mb-6"
              >
                {s.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                    <ArrowRight size={14} className="text-cyan" />
                    {detail}
                  </li>
                ))}
              </motion.ul>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan/40 to-cyan/0" />
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-16"
      >
        <p className="text-muted-foreground mb-6">Ready to start the process?</p>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold rounded-lg bg-gradient-to-r from-cyan to-cyan-light text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300 btn-premium"
        >
          Schedule Your Free Consultation <ArrowRight size={18} />
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default Process;
