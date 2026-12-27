import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, MessageSquare, FileText, Copy, Check, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "text-[#8DB9F0]",
    description: "Best for project inquiries",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "pavanchandrakc",
    href: personalInfo.github,
    color: "text-[#E9E8F8]",
    description: "Check out my code & projects",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "pavanchandra-k-c",
    href: personalInfo.linkedin,
    color: "text-[#8DB9F0]",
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
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-[#8DB9F0]/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4">
            <MessageSquare size={12} />
            CONTACT
          </Badge>
          <h2 className="section-title mb-4">
            Let&apos;s Work{" "}
            <span className="font-editorial gradient-text pr-1">Together</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Have a project in mind or want to collaborate? My inbox is always open.
          </p>
        </motion.div>

        {/* Interactive Dispatch Ticket */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <SpotlightCard className="p-6 sm:p-8 border-[#E9E8F8]/16">
            {/* Ticket Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-dashed border-[#E9E8F8]/15">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8DB9F0]">
                <span className="h-2 w-2 rounded-full bg-[#8DB9F0]" />
                DIRECT DISPATCH // {personalInfo.name.toUpperCase()}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E9E8F8]/65">
                <MapPin size={12} className="text-[#8DB9F0]" />
                {personalInfo.location}
              </div>
            </div>

            {/* Channel Cards */}
            <div className="grid sm:grid-cols-3 gap-3 mb-6">
              {contactLinks.map(({ icon: Icon, label, value, href, color, description }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] p-4 hover:border-[#8DB9F0]/55 hover:bg-[#8DB9F0]/[0.07] transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-xl bg-[#080B14]/70 border border-[#E9E8F8]/10 ${color}`}>
                      <Icon size={18} />
                    </div>
                    <Send
                      size={13}
                      className="text-muted-foreground group-hover:text-[#8DB9F0] group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#E9E8F8]">{label}</div>
                    <div className="text-xs text-[#8DB9F0] truncate mt-0.5">{value}</div>
                    <div className="text-[11px] text-muted-foreground mt-1">{description}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
