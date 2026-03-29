import { CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const fails = [
  "No clear call-to-action → visitors don’t know what to do",
  "Slow loading speed → users leave within seconds",
  "Poor mobile experience → you lose 70%+ of traffic",
  "No trust signals → people don’t feel confident to buy",
  "No lead capture system → potential customers disappear",
];

const solves = [
  "Conversion-first design built around how your customers actually buy",
  "WhatsApp & automation to capture and follow up instantly",
  "Lightning-fast performance + SEO for higher visibility and retention",
  "Designed for Indian users — payments, behavior, and trust patterns",
  "Strategic CTAs that turn visitors into real enquiries",
];

const WhyLoseMoney = () => (
  <section id="why-lose-money" className="section-padding bg-secondary/10 relative overflow-hidden">
    <div className="container-main">
      <AnimatedSection className="text-center mb-12">
        <SectionLabel label="💡 Why Your Website Isn’t Generating Revenue" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight"
        >
          Why Your Website Isn’t Generating Revenue
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-premium-lg text-muted-foreground"
        >
          Most websites look good — but silently lose you leads, sales, and money every single day. Here’s what’s going wrong… and how we fix it.
        </motion.p>
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-6">
        <AnimatedSection delay={0.1}>
          <div className="p-8 rounded-2xl border border-red-200/50 bg-red-950/30 backdrop-blur-sm hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 h-full">
            <div className="text-md font-bold uppercase tracking-wide text-red-400 mb-4">❌ Why Most Websites Fail</div>
            <ul className="space-y-3">
              {fails.map((item) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-3 leading-relaxed"
                >
                  <XCircle className="h-5 w-5 text-red-400 mt-1" />
                  <span className="text-base md:text-lg text-foreground" aria-label={item}>
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="p-8 rounded-2xl border border-cyan-300/50 bg-cyan-950/15 backdrop-blur-sm hover:shadow-xl hover:shadow-cyan-300/30 transition-all duration-300 h-full">
            <div className="text-md font-bold uppercase tracking-wide text-[#20b6a7] mb-4">✅ What We Do Differently</div>
            <ul className="space-y-3">
              {solves.map((item) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-3 leading-relaxed"
                >
                  <CheckCircle className="h-5 w-5 text-[#20b6a7] mt-1" />
                  <span className="text-base md:text-lg text-foreground">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-md font-bold text-primary shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
              >
            Get a Free Website Audit 
              </a>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default WhyLoseMoney;
