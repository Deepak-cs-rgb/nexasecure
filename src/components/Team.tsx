import { motion } from "framer-motion";

const team = [
  {
    name: "Deepak",
    role: "Founder & Cybersecurity Enthusiast",
    image: null,
    initials: "D"
  },
  {
    name: "Alex Johnson",
    role: "AI/ML Engineer",
    image: `${import.meta.env.BASE_URL}images/avatar-ai.png`,
    initials: "AJ"
  },
  {
    name: "Sarah Chen",
    role: "Security Analyst",
    image: `${import.meta.env.BASE_URL}images/avatar-security.png`,
    initials: "SC"
  },
  {
    name: "Marcus Rivera",
    role: "Mobile Developer",
    image: `${import.meta.env.BASE_URL}images/avatar-mobile.png`,
    initials: "MR"
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-card/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Meet the <span className="text-gradient">Team</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            The brilliant minds securing your digital future.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col items-center p-8 rounded-3xl bg-background border border-white/5 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-32 h-32 rounded-full mb-6 p-1 bg-gradient-to-br from-primary via-accent to-primary relative group-hover:glow-primary transition-all duration-500">
                <div className="w-full h-full rounded-full bg-background overflow-hidden flex items-center justify-center">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                    />
                  ) : (
                    <span className="text-4xl font-display font-bold text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent">
                      {member.initials}
                    </span>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <p className="text-primary text-sm font-medium text-center">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
