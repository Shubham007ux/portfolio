import { Mail, Phone, MapPin } from "lucide-react";
import { personalInfo, aboutText } from "../data";
import { useInView } from "../hooks/useInView";

export default function About() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="about" className="py-24 border-t border-[#111111]" aria-label="About section">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        <div
          ref={ref}
          className={`transition-all duration-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Section Label */}
          <div className="flex items-center gap-3 mb-10">
            <span className="text-[#3B82F6] text-xs font-mono font-medium uppercase tracking-widest">
              01 / About
            </span>
            <div className="flex-1 h-px bg-[#1a1a1a]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Text */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-6">
                Building real products, not just side projects.
              </h2>
              <p className="text-[#A1A1AA] text-base leading-7">{aboutText}</p>

              {/* Quick Info */}
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <Mail size={14} className="text-[#3B82F6] shrink-0" />
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <Phone size={14} className="text-[#3B82F6] shrink-0" />
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <MapPin size={14} className="text-[#3B82F6] shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Right: Stats / Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  number: "4+",
                  label: "Production Projects",
                  desc: "Shipped and deployed",
                },
                {
                  number: "MERN",
                  label: "Core Stack",
                  desc: "MongoDB, Express, React, Node",
                },
                {
                  number: "2026",
                  label: "Graduation Year",
                  desc: "BCA · DBUU",
                },
                {
                  number: "Open",
                  label: "To Work",
                  desc: "Internship ready",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-xl border border-[#222222] bg-[#111111]"
                >
                  <p className="text-[#FFFFFF] text-2xl font-bold tracking-tight mb-1">
                    {stat.number}
                  </p>
                  <p className="text-[#FFFFFF] text-sm font-medium mb-1">
                    {stat.label}
                  </p>
                  <p className="text-[#A1A1AA] text-xs">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
