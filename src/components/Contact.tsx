import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, MessageSquare, CheckCircle2, Loader2, FileText, PartyPopper } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
    color: "text-rose-400",
    bg: "from-rose-500/10 to-pink-500/10 border-rose-500/20",
    description: "Best for project inquiries",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "pavanchandrakc",
    href: personalInfo.github,
    color: "text-foreground",
    bg: "from-gray-500/10 to-slate-500/10 border-gray-500/20",
    description: "Check out my code & projects",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "pavanchandra-k-c",
    href: personalInfo.linkedin,
    color: "text-blue-400",
    bg: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
    description: "Let's connect professionally",
  },
];

type FormState = "idle" | "sending" | "sent";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 px-4 relative" ref={ref}>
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
            <span className="gradient-text">Together</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to say hi?
            My inbox is always open!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Contact Cards */}
          <motion.div
            className="flex flex-col gap-4"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <h3 className="text-xl font-display font-bold mb-2">Get in Touch</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              I'm currently open to new opportunities. Whether you have a question, 
              a project idea, or just want to connect — feel free to reach out!
            </p>

            {contactLinks.map(({ icon: Icon, label, value, href, color, bg, description }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-4 rounded-2xl border bg-gradient-to-br transition-all duration-300 group hover:scale-[1.02] ${bg}`}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.4 + i * 0.1 }}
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

            {/* Resume Download */}
            <Button asChild className="mt-2 w-full">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={16} />
                View My Resume
              </a>
            </Button>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Card className="p-8">
            {formState === "sent" ? (
              <motion.div
                className="flex flex-col items-center justify-center text-center h-full min-h-[300px] gap-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                >
                  <CheckCircle2 size={64} className="text-emerald-400" />
                </motion.div>
                <h3 className="text-xl font-display font-bold inline-flex items-center gap-2">
                  Message Sent! <PartyPopper size={20} className="text-primary" />
                </h3>
                <p className="text-muted-foreground text-sm">
                  Thanks for reaching out! I'll get back to you as soon as possible.
                </p>
                <Button variant="outline" size="sm" onClick={() => setFormState("idle")} className="mt-2">
                  Send Another
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-xl font-display font-bold mb-1">Send a Message</h3>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-muted-foreground" htmlFor="name">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-muted-foreground" htmlFor="email">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-muted-foreground" htmlFor="message">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Hi Pavan! I'd love to discuss..."
                  />
                </div>

                <Button type="submit" className="w-full" disabled={formState === "sending"}>
                  {formState === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
