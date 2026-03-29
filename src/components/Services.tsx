import { Globe, ShoppingBag, CreditCard, MessageCircle, Search, Layout, Zap, Server } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const services = [
  {
    icon: Globe,
    title: "Web Design & Development",
    desc: "Custom, conversion-focused websites that look stunning and drive real business results.",
    badge: "MOST POPULAR",
    color: "from-cyan to-cyan-light",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    desc: "High-converting Shopify stores optimized for the Indian market with seamless checkout.",
    color: "from-blue-400 to-cyan",
  },
  {
    icon: CreditCard,
    title: "WooCommerce + Razorpay",
    desc: "WordPress e-commerce with Razorpay, UPI, and all Indian payment gateway integrations.",
    color: "from-cyan-light to-blue-400",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    desc: "AI-powered chatbots and WhatsApp Business automation to capture and nurture leads 24/7.",
    badge: "AI POWERED",
    color: "from-green-400 to-cyan",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Rank #1 on Google with our data-driven SEO strategies tailored for local Indian businesses.",
    color: "from-cyan to-blue-500",
  },
  {
    icon: Layout,
    title: "WordPress Websites",
    desc: "Fast, secure WordPress sites with custom themes and plugins for total control.",
    color: "from-purple-400 to-cyan",
  },
  {
    icon: Zap,
    title: "Speed Optimization",
    desc: "Lightning-fast load times with 90+ PageSpeed scores. Speed equals higher conversions.",
    color: "from-yellow-400 to-cyan",
  },
  {
    icon: Server,
    title: "Hosting & Infrastructure",
    desc: "Managed cloud hosting with 99.9% uptime, SSL, backups, and enterprise-grade security.",
    color: "from-cyan to-teal-400",
  },
];

const Services = () => (
  <section id="services" className="section-padding bg-background relative overflow-hidden">
    <div className="container-main relative z-10">
      <AnimatedSection className="text-center mb-16">
        <SectionLabel label="✨ What We Do" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mt-2"
        >
          Services Built for{" "}
          <span className="font-display italic text-gradient-cyan inline-block">Growth</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-premium-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
        >
          Every service is designed with one goal — helping your business generate more revenue through the web.
        </motion.p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.06}>
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-2xl p-7 border border-border/40 bg-card hover:border-border/80 hover:shadow-lg hover:shadow-cyan/10 transition-all duration-300 h-full overflow-hidden"
            >
              {/* Badge */}
              {s.badge && (
                <motion.span 
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="absolute top-4 right-4 text-[10px] font-bold tracking-wider text-cyan bg-cyan/10 px-2.5 py-1.5 rounded-full border border-cyan/30"
                >
                  {s.badge}
                </motion.span>
              )}
              
              {/* Icon */}
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-cyan/20 transition-all duration-300"
              >
                <s.icon size={24} className="text-cyan" />
              </motion.div>
              
              {/* Content */}
              <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
