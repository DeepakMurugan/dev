import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users, Zap, Sparkles } from "lucide-react";
import SectionLabel from "./SectionLabel";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

const Hero = () => {
  return (
    <section className="relative bg-background min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--cyan)/0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--cyan)/0.08),transparent_50%)]" />
      <div className="absolute top-40 left-10 w-72 h-72 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />

      <div className="container-main relative z-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
              <SectionLabel label="🚀 Web Design Agency" />
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-foreground mb-6 bg-clip-text"
            >
              We Build{" "}
              <br className="hidden sm:block" />
              Websites That{" "}
              <br />
              <span className="text-gradient-cyan font-display italic inline-block">
                Generate Revenue
              </span>
              <br />
              {/* <span className="inline-flex items-center gap-2">— Or You Don't Pay <Sparkles size={32} className="text-cyan animate-pulse" /></span> */}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-premium text-muted-foreground max-w-lg mb-4"
            >
              From strategy to execution, we create high-converting websites
              that drive <span className="text-foreground font-semibold">leads</span>,{" "}
              <span className="text-foreground font-semibold">sales</span>, and{" "}
              <span className="text-foreground font-semibold">revenue</span> for
              ambitious Indian brands.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-muted-foreground mb-8"
            >
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-cyan/5 border border-cyan/10">
                <Zap size={14} className="text-cyan" /> Fast Delivery
              </span>
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-cyan/5 border border-cyan/10">
                <TrendingUp size={14} className="text-cyan" /> ROI Focused
              </span>
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-cyan/5 border border-cyan/10">
                <Users size={14} className="text-cyan" /> 100+ Clients
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold rounded-lg bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--cyan-light))] text-navy shadow-lg shadow-cyan/30 hover:shadow-xl hover:shadow-cyan/40 transition-all duration-300"
              >
                Get a Free Audit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#results"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg border border-border text-foreground hover:border-cyan hover:text-cyan hover:shadow-lg hover:shadow-cyan/20 transition-all duration-300"
              >
                See Our Work
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right - Premium Chart visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <motion.div 
              className="relative rounded-2xl p-8 border border-border/50 bg-gradient-to-br from-card to-card/50 shadow-2xl shadow-cyan/10 hover:shadow-cyan/20 transition-all duration-300 group"
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-muted-foreground">Revenue Growth</p>
                  <p className="text-2xl font-bold text-gradient-cyan">₹24.5L</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-cyan font-semibold bg-[hsl(var(--cyan)/0.1)] px-3 py-1.5 rounded-full">
                  <TrendingUp size={14} /> +147%
                </div>
              </div>

              {/* Bar chart */}
              <div className="flex items-end gap-3 h-48">
                {[35, 45, 38, 55, 48, 68, 62, 78, 72, 88, 82, 95].map(
                  (h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.05 }}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-[hsl(var(--cyan))] to-[hsl(var(--cyan-light))]"
                      style={{ opacity: 0.5 + (i / 12) * 0.5 }}
                    />
                  )
                )}
              </div>

              <div className="flex justify-between mt-4 text-[10px] text-muted-foreground">
                <span>Jan</span>
                <span>Mar</span>
                <span>Jun</span>
                <span>Sep</span>
                <span>Dec</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
