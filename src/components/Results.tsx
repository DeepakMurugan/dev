import { TrendingUp, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const caseStudies = [
  {
    client: "GreenLeaf Organics",
    industry: "D2C E-Commerce",
    metric: "3.2X Revenue",
    desc: "Redesigned their Shopify store with conversion-optimized checkout. Revenue grew 3.2X in 90 days.",
    stats: [
      { label: "Conversion Rate", value: "+186%" },
      { label: "Avg. Order Value", value: "+42%" },
    ],
    gradient: "from-cyan-500 to-cyan-300",
  },
  {
    client: "MediCare Clinics",
    industry: "Healthcare",
    metric: "500+ Leads/Month",
    desc: "Built a patient-friendly website with SEO and appointment booking. Leads jumped from 50 to 500+.",
    stats: [
      { label: "Organic Traffic", value: "+320%" },
      { label: "Booking Rate", value: "+210%" },
    ],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    client: "UrbanNest Realty",
    industry: "Real Estate",
    metric: "₹1.2Cr in Sales",
    desc: "Created a property listing website with virtual tours. Generated ₹1.2Cr in sales within 6 months.",
    stats: [
      { label: "Lead Quality", value: "+95%" },
      { label: "Site Visits", value: "+275%" },
    ],
    gradient: "from-purple-500 to-cyan-400",
  },
  {
    client: "SkillBridge Academy",
    industry: "EdTech",
    metric: "2,400 Enrollments",
    desc: "Designed a course platform with optimized landing pages. Achieved 2,400 enrollments in 4 months.",
    stats: [
      { label: "Sign-up Rate", value: "+340%" },
      { label: "Cost per Lead", value: "-65%" },
    ],
    gradient: "from-green-500 to-cyan-400",
  },
];

const Results = () => (
  <section id="results" className="section-padding bg-secondary/30 relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
    
    <div className="container-main">
      <AnimatedSection className="text-center mb-16">
        <SectionLabel label="📊 Portfolio" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mt-2"
        >
          Real Results for{" "}
          <span className="font-display italic text-gradient-cyan inline-block">Real Businesses</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-premium-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
        >
          Don't just take our word for it — see the numbers that matter.
        </motion.p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {caseStudies.map((cs, i) => (
          <AnimatedSection key={cs.client} delay={i * 0.1}>
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 hover:border-cyan/40 hover:shadow-2xl hover:shadow-cyan/15 transition-all duration-300 h-full overflow-hidden relative"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cs.gradient} opacity-0 group-hover:opacity-[0.02] transition-opacity duration-300`} />
              
              {/* Premium badge */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="absolute top-6 right-6 flex items-center gap-1.5 text-xs font-bold text-cyan bg-cyan/10 px-3 py-1.5 rounded-full border border-cyan/20"
              >
                <Sparkles size={12} /> Success Story
              </motion.div>

              <div className="relative z-10 flex items-start justify-between mb-4">
                <div className="flex-1">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-xs font-semibold text-cyan uppercase tracking-wider bg-cyan/10 px-2.5 py-1 rounded-full inline-block"
                  >
                    {cs.industry}
                  </motion.span>
                  <h3 className="text-2xl font-bold text-foreground mt-3">{cs.client}</h3>
                </div>
              </div>

              {/* Description */}
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground mb-6 leading-relaxed"
              >
                {cs.desc}
              </motion.p>

              {/* Stats */}
              <div className="flex gap-8 pt-6 border-t border-border/50">
                {cs.stats.map((stat, idx) => (
                  <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                  >
                    <p className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-foreground to-cyan bg-clip-text text-transparent">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Results;
