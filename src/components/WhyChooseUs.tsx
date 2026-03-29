import { Zap, Sparkles, Clock, TrendingUp, Users, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";
import { useState, useEffect } from "react";

const reasons = [
  {
    icon: Zap,
    metric: "90+",
    metricLabel: "PageSpeed",
    title: "Performance-First Approach",
    desc: "Every pixel is optimized for speed and conversions. 90+ PageSpeed scores guaranteed.",
    color: "from-yellow-400 to-cyan",
  },
  {
    icon: Sparkles,
    metric: "24/7",
    metricLabel: "Automation",
    title: "AI + Automation Built In",
    desc: "WhatsApp chatbots, automated follow-ups, and AI-powered lead nurturing from day one.",
    color: "from-purple-400 to-cyan",
  },
  {
    icon: Clock,
    metric: "2-3",
    metricLabel: "Weeks",
    title: "Fast Delivery",
    desc: "Launch in weeks, not months. Our streamlined process gets you live faster without cutting corners.",
    color: "from-blue-400 to-cyan",
  },
  {
    icon: TrendingUp,
    metric: "3-10X",
    metricLabel: "More Leads",
    title: "Conversion-Focused Design",
    desc: "We design for business results. Every element is placed to maximize leads and sales.",
    color: "from-cyan to-cyan-light",
  },
  {
    icon: Users,
    metric: "100+",
    metricLabel: "Indian Clients",
    title: "Indian Market Expertise",
    desc: "Deep understanding of Indian consumers, payment gateways, and local SEO strategies.",
    color: "from-green-400 to-cyan",
  },
  {
    icon: Headphones,
    metric: "30",
    metricLabel: "Days Free Support",
    title: "Ongoing Support & Growth",
    desc: "We don't disappear after launch. Continuous optimization, updates, and growth strategy.",
    color: "from-pink-400 to-cyan",
  },
];

// Counter animation component
const Counter = ({ value }: { value: string }) => {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  return <motion.span>{displayValue}</motion.span>;
};

const WhyChooseUs = () => (
  <section className="section-padding bg-navy relative overflow-hidden">
    {/* Premium background effects */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(215,50%,8%)] to-[hsl(215,45%,12%)]" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan/3 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-cyan/2 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
    </div>

    <div className="container-main relative z-10">
      {/* Header */}
      <AnimatedSection className="text-center mb-4">
        <SectionLabel label="⭐ Why DTechGrow" />
      </AnimatedSection>

      <AnimatedSection className="text-center mb-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight"
        >
          Why India's Fastest-Growing{" "}
          <span className="font-display italic text-gradient-cyan inline-block">
            Brands
          </span>{" "}
          Choose Us
        </motion.h2>
      </AnimatedSection>

      <AnimatedSection className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[hsl(215,15%,60%)] max-w-3xl mx-auto text-lg"
        >
          We're not just web designers — we're growth partners obsessed with your bottom line.
        </motion.p>
      </AnimatedSection>

      {/* Premium Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((r, i) => (
          <AnimatedSection key={r.title} delay={i * 0.08}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="group relative h-full overflow-hidden rounded-2xl border border-[hsl(215,30%,22%)] bg-[hsl(215,40%,12%)] hover:border-cyan/50 transition-all duration-300 p-7 hover:shadow-2xl hover:shadow-cyan/20"
            >
              {/* Animated background gradient on hover */}
              <div
                className={`absolute inset-0 opacity-0 pointer-events-none`}
              />

              {/* Top right metric badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 + 0.1 }}
                whileHover={{ scale: 1.08 }}
                className="absolute top-6 right-6 text-right z-10"
              >
                <p className="text-2xl md:text-3xl font-black text-gradient-cyan leading-none">
                  <Counter value={r.metric} />
                </p>
                <p className="text-[10px] font-bold text-cyan/70 tracking-wider uppercase mt-1">
                  {r.metricLabel}
                </p>
              </motion.div>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: 8 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`w-14 h-14 rounded-xl border-red  bg-opacity-20 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-cyan/30 transition-all duration-300 relative z-10 border border-cyan/10 group-hover:border-cyan/30`}
              >
                <r.icon size={28} className="text-cyan" />
              </motion.div>

              {/* Content */}
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.15 }}
                className="text-lg font-bold text-white mb-3 relative z-10 group-hover:text-gradient-cyan transition-all duration-300"
              >
                {r.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="text-sm text-[hsl(215,15%,55%)] leading-relaxed relative z-10 group-hover:text-[hsl(215,15%,65%)] transition-all duration-300"
              >
                {r.desc}
              </motion.p>

              {/* Hover arrow indicator */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="mt-5 flex items-center gap-2 text-xs font-semibold text-cyan relative z-10"
              >
                <span className="w-5 h-5 rounded-full bg-cyan/15 flex items-center justify-center group-hover:bg-cyan/25 transition-colors">
                  ✓
                </span>
                Verified Delivery
              </motion.div>

              {/* Border animation on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                initial={false}
                animate={{
                  boxShadow: [
                    "inset 0 0 0 1px rgba(0,0,0,0)",
                    "inset 0 0 20px 1px rgba(34, 197, 238, 0.15)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-16 pt-12 border-t border-[hsl(215,30%,20%)] text-center"
      >
        <p className="text-[hsl(215,15%,60%)] mb-6">
          Ready to experience premium web solutions?
        </p>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold rounded-lg bg-gradient-to-r from-cyan to-cyan-light text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300 btn-premium"
        >
          Get Your Free Growth Plan
          <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            →
          </motion.span>
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default WhyChooseUs;
