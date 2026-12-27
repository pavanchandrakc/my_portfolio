import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, GraduationCap, MapPin, Calendar, ChevronRight } from "lucide-react";
import { experience, education } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Separator } from "@/components/ui/separator";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIdx, setActiveIdx] = useState(0);

  const activeExp = experience[activeIdx];

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Badge variant="outline" className="mb-4">
            <Briefcase size={12} />
            EXPERIENCE & EDUCATION
          </Badge>
          <h2 className="section-title mb-4">
            My <span className="font-editorial gradient-text pr-1">Journey</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Select a role to explore what I built and shipped
          </p>
        </motion.div>

        {/* Interactive Experience Switcher */}
        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-12 gap-6 mb-14 items-start"
        >
          {/* Left Timeline Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {experience.map((exp, i) => {
              const isSelected = activeIdx === i;
              return (
                <button
                  key={`${exp.company}-${exp.role}`}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "border-[#a3e635]/60 bg-[#0d141c] shadow-[0_12px_32px_rgba(132,204,22,0.12)]"
                      : "border-border/50 glass-card hover:border-[#a3e635]/30"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? "bg-[#a3e635]" : "bg-muted-foreground/40"
                        }`}
                      />
                      <span className="text-xs font-mono text-primary">{exp.duration}</span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-foreground truncate">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground truncate">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      isSelected ? "text-[#a3e635] translate-x-0.5" : "text-muted-foreground"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Role Details */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8 border-border/60">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                    {activeExp.role}
                  </h3>
                  <p className="text-sm font-semibold text-primary mt-0.5">
                    {activeExp.company}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">
                    <Calendar size={11} />
                    {activeExp.duration}
                  </Badge>
                  <Badge variant="outline">
                    <MapPin size={11} />
                    {activeExp.location}
                  </Badge>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-muted-foreground mb-6">
                {activeExp.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Separator className="mb-4" />
              <div className="flex flex-wrap gap-1.5">
                {activeExp.tech.map((t) => (
                  <Badge key={t} className="rounded-md px-2.5 py-0.5 text-[11px]">
                    {t}
                  </Badge>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap size={20} className="text-primary" />
            <h3 className="text-xl font-display font-bold">Education</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {education.map((edu) => (
              <motion.div key={edu.degree} whileHover={{ y: -3 }}>
                <SpotlightCard className="rounded-2xl p-5 hover:border-primary/35 h-full">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge className="px-2.5 py-0.5">{edu.score}</Badge>
                    <span className="text-xs text-muted-foreground">{edu.duration}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-foreground mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {edu.institution}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
