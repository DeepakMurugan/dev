import { Camera, ShoppingCart, Heart, Zap, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const solutions = [
  {
    icon: Camera,
    title: "Photographers & Drone Services",
    subtitle: "Stunning portfolio websites that book clients",
    desc: "Showcase your best work with blazing-fast galleries, integrated booking, and Instagram-ready designs that turn views into bookings.",
    features: [
      "Portfolio galleries",
      "Booking system",
      "Instagram integration",
      "Mobile-optimized"
    ],
    bgColor: "bg-purple-100",
    iconBg: "bg-purple-200",
    iconColor: "text-purple-600",
    buttonColor: "from-purple-400 to-purple-500"
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Brands",
    subtitle: "Stores that convert browsers into buyers",
    desc: "Shopify or WooCommerce stores with Indian payment gateways, conversion optimization, and growth automation built in.",
    features: [
      "Razorpay & UPI",
      "Conversion optimization",
      "Inventory management",
      "Marketing automation"
    ],
    bgColor: "bg-orange-100",
    iconBg: "bg-orange-200",
    iconColor: "text-orange-600",
    buttonColor: "from-orange-400 to-orange-500"
  },
  {
    icon: Heart,
    title: "Clinics & Hospitals",
    subtitle: "Build patient trust online",
    desc: "Professional healthcare websites with appointment booking, patient management, and trust-building design that grows your practice.",
    features: [
      "Appointment booking",
      "Patient management",
      "Trust-building design",
      "Mobile-first"
    ],
    bgColor: "bg-pink-100",
    iconBg: "bg-pink-200",
    iconColor: "text-pink-600",
    buttonColor: "from-pink-400 to-pink-500"
  },
  {
    icon: Zap,
    title: "Influencers & Personal Brands",
    subtitle: "Your digital home that monetizes your audience",
    desc: "Personal branding websites with lead funnels, digital product selling, and audience monetization tools that work while you sleep.",
    features: [
      "Personal branding",
      "Lead funnels",
      "Digital product sales",
      "Analytics dashboard"
    ],
    bgColor: "bg-blue-100",
    iconBg: "bg-blue-200",
    iconColor: "text-blue-600",
    buttonColor: "from-blue-400 to-blue-500"
  },
];

const Solutions = () => (
  <section id="solutions" className="section-padding bg-background relative overflow-hidden">
    <div className="container-main relative z-10">
      {/* Header */}
      <AnimatedSection className="text-center mb-16">
        <SectionLabel label="🏢 Built For Your Industry" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mt-2"
        >
          Solutions Tailored to{" "}
          <span className="font-display italic text-cyan inline-block">Your Niche</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-premium-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
        >
          We don't do one-size-fits-all. Every industry has unique needs, and we build with that in mind.
        </motion.p>
      </AnimatedSection>

      {/* Solutions Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {solutions.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.1}>
            <motion.div 
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group relative rounded-2xl p-8 border border-gray-200 ${s.bgColor} transition-all duration-300 h-full overflow-hidden`}
            >
              {/* Icon */}
              <motion.div 
                whileHover={{ scale: 1.15, rotate: 5 }}
                className={`w-16 h-16 rounded-xl ${s.iconBg} flex items-center justify-center mb-6 transition-all duration-300`}
              >
                <s.icon size={32} className={s.iconColor} />
              </motion.div>

              {/* Title & Subtitle */}
              <motion.h3 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.1 }}
                className="text-xl font-bold text-foreground mb-1"
              >
                {s.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.15 }}
                className="text-sm text-muted-foreground mb-4"
              >
                {s.subtitle}
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="text-sm text-muted-foreground leading-relaxed mb-6"
              >
                {s.desc}
              </motion.p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 mb-7">
                {s.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.25 + idx * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 size={18} className="text-cyan flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Learn More Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-full bg-gradient-to-r ${s.buttonColor} text-white shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                Learn More
                <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Solutions;
