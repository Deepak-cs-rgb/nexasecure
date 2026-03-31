import { motion } from "framer-motion";
import { Mic, AlertTriangle, MessageSquare, ExternalLink } from "lucide-react";

const projects = [
  {
    icon: Mic,
    title: "Voice-Based App Lock",
    description: "AI-powered voice authentication app that secures your device using unique voice patterns. Eliminates PIN/password vulnerabilities entirely.",
    tags: ["AI/ML", "React Native", "Python"],
    demoLink: "#"
  },
  {
    icon: AlertTriangle,
    title: "Women Safety SOS App",
    description: "Location-based emergency alert system that sends SOS notifications with real-time GPS coordinates to trusted contacts instantly.",
    tags: ["iOS", "Android", "Geolocation"],
    demoLink: "#"
  },
  {
    icon: MessageSquare,
    title: "AI Security Chatbot",
    description: "Advanced NLP-based smart assistant that understands natural language and provides intelligent, context-aware responses to security threats.",
    tags: ["OpenAI", "Node.js", "React"],
    demoLink: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Explore our portfolio of innovative solutions combining artificial intelligence 
              with robust security measures to solve real-world problems.
            </motion.p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col bg-card rounded-3xl border border-white/5 overflow-hidden group hover:border-primary/50 transition-all duration-300"
            >
              <div className="p-8 flex-grow">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                  <project.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 border-t border-white/5 bg-background/50">
                <a 
                  href={project.demoLink}
                  onClick={(e) => { e.preventDefault(); alert("Demo mode: Feature coming soon!"); }}
                  className="w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-primary bg-primary/10 hover:bg-primary hover:text-background transition-colors duration-300"
                >
                  View Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
