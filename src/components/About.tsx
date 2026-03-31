import { motion } from "framer-motion";
import { Shield, Eye, Cpu } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-primary">NexaSecure</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-muted-foreground text-lg mb-8 leading-relaxed">
              NexaSecure is a cutting-edge cybersecurity and AI solutions company committed to protecting 
              businesses and individuals in the digital age. We believe that security shouldn't be an 
              afterthought, but the foundation of all technological innovation.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex gap-4 items-center p-6 rounded-2xl bg-card border border-white/5 mb-6">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide advanced cybersecurity and AI-based solutions that safeguard digital 
                  infrastructure and empower organizations to operate securely.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-4 items-center p-6 rounded-2xl bg-card border border-white/5">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To build a safer digital world where technology and security coexist harmoniously, 
                  enabling innovation without compromise.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative bg-gradient-to-br from-card to-background p-8 flex items-center justify-center group">
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="relative w-full h-full border border-primary/20 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="absolute w-3/4 h-3/4 border border-accent/30 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite_reverse]">
                  <div className="w-1/2 h-1/2 border border-primary/40 rounded-full" />
                </div>
              </div>
              <Cpu className="absolute w-24 h-24 text-white drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
            </div>
            {/* Decorative dots */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[radial-gradient(circle,hsl(var(--primary))_2px,transparent_2px)] [background-size:16px_16px] opacity-30" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[radial-gradient(circle,hsl(var(--accent))_2px,transparent_2px)] [background-size:16px_16px] opacity-30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
