import { motion } from "framer-motion";

const ClientsMarquee = () => {
  // Sample client logos - you can replace with actual logo URLs or company names
  const clients = [
    { id: 1, name: "Chennai Spice Co.", initials: "CSC" },
    { id: 2, name: "MedCare Clinics", initials: "MCC" },
    { id: 3, name: "Lens & Light Studios", initials: "LLS" },
    { id: 4, name: "TechTalk Influencer", initials: "TTI" },
    { id: 5, name: "TechStart Solutions", initials: "TSS" },
    { id: 6, name: "Bloom Boutique", initials: "BB" },
    { id: 1, name: "Chennai Spice Co.", initials: "CSC" },
    { id: 2, name: "MedCare Clinics", initials: "MCC" },
    { id: 3, name: "Lens & Light Studios", initials: "LLS" },
    { id: 4, name: "TechTalk Influencer", initials: "TTI" },
  ];

  return (
    <section className="relative py-16 md:py-20 bg-background overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-cyan mb-2 tracking-wider uppercase">
            ✨ Trusted Partners
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Businesses Growing With Us
          </h2>
        </motion.div>

        {/* Marquee container */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {clients.map((client, index) => (
              <motion.div
                key={`${client.id}-${index}`}
                className="flex-shrink-0 w-40 h-24 rounded-2xl border border-border/30 bg-gradient-to-br from-card to-card/50 flex items-center justify-center group hover:border-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan/10"
                whileHover={{ y: -4 }}
              >
                <div className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan-light/10 flex items-center justify-center mb-2 group-hover:from-cyan/30 group-hover:to-cyan-light/20 transition-all duration-300 mx-auto">
                    <span className="text-lg font-bold text-gradient-cyan">
                      {client.initials}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground truncate px-2">
                    {client.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats below marquee */}
        {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 pt-12 border-t border-border/30">
          {[
            { number: "100+", label: "Websites Built" },
            { number: "10X", label: "Max ROI" },
            { number: "98%", label: "Satisfaction" },
            { number: "50+", label: "Industries" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-gradient-cyan mb-1">
                {stat.number}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div> */}




      </div>
    </section>
  );
};

export default ClientsMarquee;
