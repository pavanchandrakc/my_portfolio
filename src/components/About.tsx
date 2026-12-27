import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, MapPin, Coffee, Heart, Code, Zap } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

const highlights = [
  { icon: Code, label: "Clean Code Advocate", color: "text-primary" },
  { icon: Zap, label: "Fast & Performant Apps", color: "text-accent" },
  { icon: Heart, label: "Passion-Driven Developer", color: "text-rose-400" },
  { icon: Coffee, label: "Coffee-Powered", color: "text-amber-400" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-4 relative">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border/60 text-xs font-medium text-muted-foreground mb-4">
            <User size={12} />
            ABOUT ME
          </div>
          <h2 className="section-title mb-4">
            Crafting Code with{" "}
            <span className="gradient-text">Purpose</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Get to know the developer behind the keyboard
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Visual */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative flex justify-center"
          >
            {/* Avatar Frame */}
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary to-accent blur-2xl opacity-30 scale-110" />
              
              {/* Avatar */}
              <div className="relative w-72 h-72 rounded-3xl overflow-hidden border-2 border-border/60 glass-card">
                <img
                  src={`https://avatars.githubusercontent.com/pavanchandrakc?v=4`}
                  alt="Pavan Chandra K C"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=Pavan+Chandra&background=6d28d9&color=fff&size=288&bold=true&font-size=0.4`;
                  }}
                />
              </div>

              {/* Floating badge — Location */}
              <motion.div
                className="absolute -bottom-4 -left-6 glass border border-border/60 rounded-2xl px-4 py-3 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
              >
                <MapPin size={14} className="text-accent" />
                <span className="text-sm font-medium">India 🇮🇳</span>
              </motion.div>

              {/* Floating badge — Status */}
              <motion.div
                className="absolute -top-4 -right-6 glass border border-border/60 rounded-2xl px-4 py-3 flex items-center gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-sm font-medium">Available</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <h3 className="text-2xl font-display font-bold mb-4">
              Hey there! I'm{" "}
              <span className="gradient-text">Pavan Chandra K C</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              When I'm not writing code, you'll find me exploring the latest in web technologies, 
              contributing to open-source projects on GitHub, or brewing the perfect cup of coffee
              to fuel my next build. I believe in continuous learning and sharing knowledge 
              with the developer community.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map(({ icon: Icon, label, color }, i) => (
                <motion.div
                  key={label}
                  className="glass-card border border-border/50 rounded-xl px-4 py-3 flex items-center gap-3 hover:border-primary/30 transition-all duration-300"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <Icon size={16} className={color} />
                  <span className="text-sm font-medium">{label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View GitHub
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Connect on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
