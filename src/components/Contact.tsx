import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

const links = [
  { label: "GitHub", href: personalInfo.github, icon: FaGithub },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: FaLinkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          Contact
        </p>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 lg:col-span-7">
            <h2 className="section-title mb-3">Get in touch</h2>
            <p className="max-w-xl text-sm leading-6 text-[#E9E8F8]/60 sm:text-base">
              Have a question about my work or want to discuss a project? Email is the best way to reach me.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E9E8F8] px-4 py-3 text-sm font-semibold text-[#080B14] transition-colors hover:bg-[#8DB9F0]"
            >
              <Mail size={16} />
              {personalInfo.email}
              <ArrowUpRight size={15} />
            </a>
            <p className="mt-6 flex items-center gap-2 text-sm text-[#E9E8F8]/55">
              <MapPin size={15} className="text-[#8DB9F0]" />
              {personalInfo.location}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm font-medium text-[#E9E8F8]/80 transition-colors hover:border-[#8DB9F0]/35 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {label}
                </span>
                <ArrowUpRight size={15} className="text-[#8DB9F0]" />
              </a>
            ))}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm font-medium text-[#E9E8F8]/80 transition-colors hover:border-[#8DB9F0]/35 hover:text-white"
            >
              <span className="flex items-center gap-3">
                <FileText size={18} />
                Resume
              </span>
              <ArrowUpRight size={15} className="text-[#8DB9F0]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
