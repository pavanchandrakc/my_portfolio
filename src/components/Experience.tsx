import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { experience, education } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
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
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Industry internships and academic foundation in AI/ML and backend engineering
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{ y: -4 }}
              className="flex"
            >
              <Card className="p-5 sm:p-7 hover:border-primary/40 flex flex-col w-full">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-display font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-primary mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <Badge variant="outline">
                    <Calendar size={11} />
                    {exp.duration}
                  </Badge>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                  <MapPin size={12} className="text-accent" />
                  {exp.location}
                </div>

                <ul className="space-y-2.5 text-sm text-muted-foreground mb-6 flex-1">
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <Separator className="mb-4" />
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <Badge key={t} className="rounded-md px-2.5 py-0.5 text-[11px]">
                      {t}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          variants={fadeUp}
          custom={3}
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
                <Card className="rounded-2xl p-5 hover:border-primary/30 h-full">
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
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
