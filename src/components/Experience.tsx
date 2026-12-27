import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, GraduationCap, MapPin, Calendar, ChevronRight } from "lucide-react";
import { experience, education } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Separator } from "@/components/ui/separator";

const expYears = ["2026", "2025"];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIdx, setActiveIdx] = useState(0);

  const activeExp = experience[activeIdx];
  const activeYear = expYears[activeIdx] || "2026";

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Left Sticky Year Display ("Let's go back in time.") */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Badge variant="outline" className="mb-4">
              <Briefcase size={12} />
              MY STORY
            </Badge>
            <h2 className="section-title mb-3">
              Let&apos;s go back{" "}
              <span className="font-editorial gradient-text pr-1">in time.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-6">
              Select a milestone to inspect what I built and shipped
            </p>

            <div className="overflow-hidden mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeYear}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="font-display text-6xl sm:text-8xl font-black tracking-tighter gradient-text select-none"
                >
                  {activeYear}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Role Selector */}
            <div className="flex flex-col gap-3">
              {experience.map((exp, i) => {
                const isSelected = activeIdx === i;
                return (
                  <button
                    key={`${exp.company}-${exp.role}`}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`w-full text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "border-[#8DB9F0]/65 bg-[#11182B] shadow-[0_12px_32px_rgba(141,185,240,0.14)]"
                        : "border-[#E9E8F8]/10 glass-card hover:border-[#8DB9F0]/35"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isSelected ? "bg-[#8DB9F0]" : "bg-[#E9E8F8]/30"
                          }`}
                        />
                        <span className="text-xs font-mono text-[#8DB9F0]">{exp.duration}</span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#E9E8F8] truncate">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`flex-shrink-0 transition-transform duration-300 ${
                        isSelected ? "text-[#8DB9F0] translate-x-0.5" : "text-[#E9E8F8]/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Role Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeExp.company}-${activeExp.role}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="p-6 sm:p-8 border-white/12">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {activeExp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#8DB9F0] mt-0.5">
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
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8DB9F0] flex-shrink-0" />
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap size={20} className="text-[#8DB9F0]" />
            <h3 className="text-xl font-display font-bold text-[#E9E8F8]">Education</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {education.map((edu) => (
              <motion.div key={edu.degree} whileHover={{ y: -3 }}>
                <SpotlightCard className="rounded-2xl p-5 hover:border-[#8DB9F0]/40 h-full">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge className="px-2.5 py-0.5">{edu.score}</Badge>
                    <span className="text-xs text-muted-foreground">{edu.duration}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-white mb-1">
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
