import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { experience, education } from "@/data/portfolio";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative px-6 py-16 md:px-10 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Experience</p>
          <h2 className="section-heading max-w-3xl">
            Where I&apos;ve shipped production systems and AI workflows.
          </h2>
        </motion.div>

        <div className="mt-10 divide-y divide-[#f5f3ee]/[0.08] border-y border-[#f5f3ee]/[0.08]">
          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="grid gap-6 py-8 md:grid-cols-12 md:py-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-[#a8a39c]">
                  {exp.duration}
                </p>
                <p className="mt-1 font-mono text-xs text-[#6a6660]">
                  {exp.location}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-lg font-medium text-[#f5f3ee] md:text-xl">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm text-[#a8a39c]">{exp.company}</p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#a8a39c]">
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6a6660]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#f5f3ee]/10 bg-[#0d0d0d] px-2.5 py-1 font-mono text-[11px] text-[#a8a39c]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-14"
        >
          <p className="eyebrow">Education</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {education.map((edu) => (
              <div key={edu.degree} className="surface-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#6a6660]">
                  <span>{edu.duration}</span>
                  <span className="text-[#f5f3ee]">{edu.score}</span>
                </div>
                <h4 className="mt-3 text-base font-medium text-[#f5f3ee]">
                  {edu.degree}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a8a39c]">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
