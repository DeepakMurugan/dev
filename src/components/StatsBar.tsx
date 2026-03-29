import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10X", label: "Avg. ROI for Clients" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Industries Served" },
];

const CounterStat = ({ value, label }: { value: string; label: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!inView) return;

    const numValue = parseInt(value);
    const duration = 2; // 2 seconds
    const frames = 60;
    const increment = numValue / frames;

    let current = 0;
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      current += increment;
      if (frame >= frames) {
        setDisplayValue(value);
        clearInterval(interval);
      } else {
        setDisplayValue(Math.floor(current) + "+");
      }
    }, (duration * 1000) / frames);

    return () => clearInterval(interval);
  }, [inView, value]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="text-center group"
    >
      <motion.p 
        className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gradient-cyan mb-2 group-hover:scale-110 transition-transform duration-300"
      >
        {displayValue}
      </motion.p>
      <p className="text-sm md:text-base text-muted-foreground group-hover:text-foreground transition-colors duration-300">{label}</p>
    </motion.div>
  );
};

const StatsBar = () => (
  <section className="border-y border-border bg-gradient-to-r from-card via-card/50 to-card/30 relative overflow-hidden">
    {/* Animated background */}
    <div className="absolute inset-0">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
    </div>

    <div className="container-main py-12 md:py-16 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
        {stats.map((stat) => (
          <motion.div key={stat.label}>
            <CounterStat {...stat} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsBar;
