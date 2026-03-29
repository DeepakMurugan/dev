import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "CEO, GreenLeaf Organics",
    text: "DTechGrow transformed our online presence completely. Our revenue tripled in just 3 months. The team understood our D2C challenges and delivered a website that actually sells.",
    rating: 5,
  },
  {
    name: "Dr. Priya Patel",
    role: "Founder, MediCare Clinics",
    text: "We went from 50 leads to 500+ per month. The website they built is not only beautiful but patients find it incredibly easy to book appointments. Best investment we've made.",
    rating: 5,
  },
  {
    name: "Arjun Malhotra",
    role: "Director, UrbanNest Realty",
    text: "The virtual tour integration and lead capture system DTechGrow built generated ₹1.2Cr in property sales. They truly understand the real estate market in India.",
    rating: 5,
  },
  {
    name: "Sneha Gupta",
    role: "Co-founder, SkillBridge Academy",
    text: "Our enrollment numbers skyrocketed after DTechGrow redesigned our platform. The landing pages they created convert like crazy. Highly recommend for any EdTech startup.",
    rating: 5,
  },
  {
    name: "Vikram Desai",
    role: "Owner, Desai & Associates",
    text: "As a law firm, we needed a website that builds trust. DTechGrow delivered exactly that — professional, fast, and it ranks on Google's first page for our key terms.",
    rating: 5,
  },
  {
    name: "Meera Krishnan",
    role: "Founder, Spice Route Foods",
    text: "From branding to website to SEO, DTechGrow handled everything. Our online orders increased by 400% in the first quarter. They're not just developers — they're growth partners.",
    rating: 5,
  },
];

const Testimonials = () => (
  <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0 bg-gradient-to-b from-cyan/5 via-transparent to-cyan/5" />
    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob-slow" />
    
    <div className="container-main relative z-10">
      <AnimatedSection className="text-center mb-16">
        <SectionLabel label="⭐ Testimonials" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight mt-2"
        >
          Trusted by{" "}
          <span className="font-display italic text-gradient-cyan inline-block">Growing Businesses</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg"
        >
          Here's what our clients across India have to say about working with us.
        </motion.p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {testimonials.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.08}>
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 hover:border-cyan/40 hover:shadow-2xl hover:shadow-cyan/10 transition-all duration-300 h-full flex flex-col relative overflow-hidden"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Quote icon */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="relative z-10 w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center mb-4 group-hover:bg-cyan/20 transition-colors"
              >
                <Quote size={18} className="text-cyan" />
              </motion.div>

              {/* Star rating */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative z-10 flex gap-1 mb-4"
              >
                {[...Array(t.rating)].map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.1 + j * 0.05 }}
                  >
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Testimonial text */}
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="relative z-10 text-sm text-muted-foreground leading-relaxed flex-1 mb-6 italic"
              >
                "{t.text}"
              </motion.p>

              {/* Author info */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="relative z-10 pt-6 border-t border-border/50"
              >
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-cyan font-medium mt-1">{t.role}</p>
              </motion.div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
