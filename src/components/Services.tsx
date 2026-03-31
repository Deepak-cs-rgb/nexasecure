import { motion } from "framer-motion";
import { ShieldCheck, Terminal, Target, Bot, Smartphone } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity Solutions",
    description: "Comprehensive protection strategies to defend against evolving cyber threats and zero-day vulnerabilities.",
    color: "primary"
  },
  {
    icon: Terminal,
    title: "Ethical Hacking",
    description: "Authorized penetration testing to identify vulnerabilities before attackers do, securing your perimeters.",
    color: "accent"
  },
  {
    icon: Target,
    title: "Penetration Testing",
    description: "Rigorous security assessments to test and strengthen your defenses against real-world attack scenarios.",
    color: "primary"
  },
  {
    icon: Bot,
    title: "AI Chatbot Development",
    description: "Intelligent NLP-powered chatbots to automate customer interactions with context-aware responses.",
    color: "accent"
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Secure and scalable mobile applications for iOS and Android built with security-first architecture.",
    color: "primary"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-card/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            We offer a comprehensive suite of security and AI services designed to protect and accelerate your business.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-background p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden"
            >
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${service.color === 'primary' ? 'from-primary to-transparent' : 'from-accent to-transparent'}`} />
              
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10 transition-transform duration-500 group-hover:-translate-y-2 ${service.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                <service.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
              <p className="text-muted-foreground relative z-10">{service.description}</p>
              
              {/* Animated bottom border */}
              <div className={`absolute bottom-0 left-0 h-1 bg-${service.color} w-0 group-hover:w-full transition-all duration-500 ease-out`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
