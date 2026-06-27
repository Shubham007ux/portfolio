import { GraduationCap, BookOpen, MapPin, Calendar } from "lucide-react";
import { education } from "../data";
import { useInView } from "../hooks/useInView";

export default function Education() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="education" className="py-24 border-t border-[#111111]" aria-label="Education section">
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
              04 / Education
            </span>
            <div className="flex-1 h-px bg-[#1a1a1a]" />
          </div>

          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-3">
              Academic Background
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-xl">
              Currently pursuing a degree with a specialization in Full Stack Development.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#222222] ml-5 hidden md:block" />

            <div className="md:pl-16 relative">
              {/* Timeline dot */}
              <div className="absolute left-0 top-6 hidden md:flex w-10 h-10 rounded-full border border-[#222222] bg-[#111111] items-center justify-center">
                <GraduationCap size={16} className="text-[#3B82F6]" />
              </div>

              {/* Card */}
              <div className="rounded-xl border border-[#222222] bg-[#111111] p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-[#FFFFFF] font-semibold text-base mb-1">
                      {education.degree}
                    </h3>
                    <p className="text-[#3B82F6] text-sm font-medium mb-3">
                      {education.institution}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                      <span className="flex items-center gap-1.5 text-[#A1A1AA] text-xs">
                        <Calendar size={12} />
                        {education.period}
                      </span>
                      <span className="flex items-center gap-1.5 text-[#A1A1AA] text-xs">
                        <MapPin size={12} />
                        {education.location}
                      </span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#222222] bg-[#0A0A0A] self-start shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[#A1A1AA] text-xs font-medium">In Progress</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#1e1e1e] mb-5" />

                {/* Coursework */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen size={13} className="text-[#A1A1AA]" />
                    <p className="text-[#A1A1AA] text-xs uppercase tracking-widest font-medium">
                      Relevant Coursework
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1.5 rounded-md border border-[#222222] bg-[#0A0A0A] text-[#A1A1AA] text-xs font-medium hover:border-[#333333] hover:text-[#FFFFFF] transition-colors duration-150"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
