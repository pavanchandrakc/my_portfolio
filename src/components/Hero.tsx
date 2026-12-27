import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-6rem)] flex-col justify-start px-5 py-10 sm:px-8 sm:py-12 lg:min-h-[calc(100svh-8.125rem)] lg:justify-center lg:py-8"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E9E8F8]/65 mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-[#8DB9F0]" />
              AI/ML &amp; backend developer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-extrabold tracking-tight text-[#E9E8F8] leading-[1.06]"
            >
              Hi, I&apos;m <span className="gradient-text">Pavan.</span>
              <br />
              <span className="text-[#E9E8F8]/85 font-semibold text-3xl sm:text-5xl lg:text-[3.25rem]">
                I build AI tools and backends.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <Button size="lg" asChild>
                <a href="#projects">View selected work</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`mailto:${personalInfo.email}`}>
                  <Mail size={16} />
                  Get in touch
                </a>
              </Button>
              <div className="flex items-center gap-2 ml-1">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-[#E9E8F8]/14 text-[#E9E8F8]/75 hover:text-[#8DB9F0] hover:border-[#8DB9F0]/50 transition-all"
                  aria-label="GitHub"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-[#E9E8F8]/14 text-[#E9E8F8]/75 hover:text-[#8DB9F0] hover:border-[#8DB9F0]/50 transition-all"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={17} />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="relative w-64 h-72 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border border-[#E9E8F8]/16 bg-[#0F1627] shadow-[0_18px_40px_rgba(4,6,14,0.35)]">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-[#080B14] to-transparent px-4 pb-4 pt-12 text-sm text-white">
                  <MapPin size={14} /> {personalInfo.location}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl justify-center border-t border-[#E9E8F8]/12 pt-5">
        <a
          href="#doors"
          className="inline-flex items-center gap-1.5 text-xs text-[#E9E8F8]/65 hover:text-[#8DB9F0] transition-colors"
        >
          More about my work <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
