import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, MessageSquare, FileText, Copy, Check } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "text-[#8DB9F0]",
    bg: "from-[#8DB9F0]/12 to-[#E9E8F8]/[0.03] border-[#8DB9F0]/28",
    description: "Best for project inquiries",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "pavanchandrakc",
    href: personalInfo.github,
    color: "text-[#E9E8F8]",
    bg: "from-[#E9E8F8]/[0.08] to-[#8DB9F0]/[0.02] border-[#E9E8F8]/16",
    description: "Check out my code & projects",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "pavanchandra-k-c",
    href: personalInfo.linkedin,
    color: "text-[#8DB9F0]",
    bg: "from-[#8DB9F0]/12 to-[#E9E8F8]/[0.03] border-[#8DB9F0]/28",
    description: "Let's connect professionally",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Badge variant="outline" className="mb-4">
            <MessageSquare size={12} />
            CONTACT
          </Badge>
          <h2 className="section-title mb-4">
            Let's Work{" "}
            <span className="font-editorial gradient-text pr-1">Together</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to say hi?
            My inbox is always open!
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto flex flex-col gap-4"
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="text-center mb-2">
            <h3 className="text-xl font-display font-bold mb-2">Get in Touch</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              I'm currently open to new opportunities. Whether you have a question,
              a project idea, or just want to connect — feel free to reach out!
            </p>
          </div>

          {contactLinks.map(({ icon: Icon, label, value, href, color, bg, description }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className={`flex items-center gap-4 p-4 rounded-2xl border bg-gradient-to-br transition-all duration-300 group hover:scale-[1.02] ${bg}`}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <div className={`p-3 rounded-xl bg-background/50 ${color} flex-shrink-0`}>
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{label}</div>
                <div className="text-xs text-muted-foreground truncate">{value}</div>
                <div className="text-[11px] text-muted-foreground/70 mt-0.5">{description}</div>
              </div>
              <Send size={14} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </motion.a>
          ))}

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <Button asChild className="w-full">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={16} />
                View My Resume
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={copyEmail} className="w-full">
              {copied ? <Check size={16} className="text-[#8DB9F0]" /> : <Copy size={16} />}
              {copied ? "Email Copied!" : "Copy Email Address"}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
