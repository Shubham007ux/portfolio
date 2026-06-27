import { skills } from "../data";
import { useInView } from "../hooks/useInView";

const categoryIcons: Record<string, string> = {
  Frontend: "◈",
  Backend: "⬡",
  Database: "◉",
  Programming: "⟨⟩",
  Tools: "⚙",
};

export default function Skills() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="skills" className="py-24 border-t border-[#111111]" aria-label="Skills section">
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
              02 / Skills
            </span>
            <div className="flex-1 h-px bg-[#1a1a1a]" />
          </div>

          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-3">
              Technologies & Tools
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-xl">
              A focused set of technologies I use to build production-quality
              web applications end-to-end.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#222222] bg-[#111111] p-5"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="text-[#3B82F6] text-sm font-mono">
                    {categoryIcons[group.category] ?? "·"}
                  </span>
                  <h3 className="text-[#FFFFFF] text-sm font-semibold">
                    {group.category}
                  </h3>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded-md border border-[#222222] bg-[#0A0A0A] text-[#A1A1AA] text-xs font-medium hover:border-[#333333] hover:text-[#FFFFFF] transition-colors duration-150"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* MERN Stack summary card */}
            <div className="rounded-xl border border-[#3B82F6]/20 bg-[#3B82F6]/5 p-5 sm:col-span-2 lg:col-span-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[#3B82F6] text-xs font-bold">M</span>
                </div>
                <div>
                  <p className="text-[#FFFFFF] text-sm font-semibold mb-1">
                    MERN Stack Developer
                  </p>
                  <p className="text-[#A1A1AA] text-xs leading-relaxed max-w-2xl">
                    Proficient in building full-stack applications from database schema design to
                    REST API development to responsive React frontends. Comfortable working across
                    the entire stack independently or as part of a team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
