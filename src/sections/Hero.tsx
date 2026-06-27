import { ArrowRight, Download, MapPin, Briefcase } from "lucide-react";
import { personalInfo } from "../data";
import { scrollToSection } from "../utils/scrollTo";
import { GitHubIcon, LinkedInIcon } from "../components/SocialIcons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16"
      aria-label="Hero section"
    >
      {/* Subtle grid background — purely CSS */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #111111 1px, transparent 1px),
            linear-gradient(to bottom, #111111 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,0,0,0.5) 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,0,0,0.5) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 md:px-8 w-full py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#222222] bg-[#111111] mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-[#A1A1AA] text-xs font-medium">
                Available for internship
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[52px] font-bold text-[#FFFFFF] leading-[1.15] tracking-tight mb-6">
              Hi, I'm{" "}
              <span className="text-[#3B82F6]">shubham kumar.</span>
            </h1>

            <p className="text-[#A1A1AA] text-lg md:text-xl leading-relaxed mb-10 max-w-[520px]">
              Full Stack Developer focused on building responsive, scalable, and
              user-friendly web applications.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors duration-150"
              >
                View Projects
                <ArrowRight size={15} strokeWidth={2.5} />
              </button>
              <a
                href={personalInfo.resumeUrl}
                download="Shubham_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#222222] bg-[#111111] hover:bg-[#1a1a1a] hover:border-[#333333] text-[#FFFFFF] text-sm font-medium transition-colors duration-150"
              >
                <Download size={14} strokeWidth={2.5} />
                Download Resume
              </a>
            </div>

            {/* Location + quick stats row */}
            <div className="flex flex-wrap items-center gap-5 mt-10 pt-8 border-t border-[#111111]">
              <div className="flex items-center gap-1.5 text-[#A1A1AA] text-sm">
                <MapPin size={13} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="w-px h-4 bg-[#222222]" />
              <div className="text-[#A1A1AA] text-sm">
                <span className="text-[#FFFFFF] font-semibold">4+</span> shipped projects
              </div>
              <div className="w-px h-4 bg-[#222222]" />
              <div className="text-[#A1A1AA] text-sm">
                MERN Stack
              </div>
            </div>
          </div>

          {/* Right - Developer Card */}
          <div className="lg:flex lg:justify-end">
            <div className="w-full max-w-[360px] mx-auto lg:mx-0">
              <div className="rounded-xl border border-[#222222] bg-[#111111] overflow-hidden">
                {/* Card Header — fake window chrome */}
                <div className="px-5 py-3.5 border-b border-[#222222] flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] opacity-70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] opacity-70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27C840] opacity-70" />
                  </div>
                  <span className="text-[#555] text-xs font-mono ml-1">
                    developer-card.tsx
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  {/* Avatar + Name */}
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center shrink-0">
                      <span className="text-[#3B82F6] text-lg font-bold">S</span>
                    </div>
                    <div>
                      <p className="text-[#FFFFFF] font-semibold text-sm">
                        shubham kumar
                      </p>
                      <p className="text-[#A1A1AA] text-xs mt-0.5">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#1e1e1e]" />

                  {/* Status Tags */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                      <span className="text-[#A1A1AA] text-sm">
                        MERN Stack Developer
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="text-[#A1A1AA] text-sm">Open To Work</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Briefcase size={11} className="text-[#A1A1AA] shrink-0" />
                      <span className="text-[#A1A1AA] text-sm">
                        Available For Internship
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#1e1e1e]" />

                  {/* Stack chips */}
                  <div>
                    <p className="text-[#555] text-[10px] uppercase tracking-widest mb-2.5 font-medium">
                      Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["React", "Node.js", "Express", "MongoDB"].map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded-md bg-[#0A0A0A] border border-[#222222] text-[#A1A1AA] text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#1e1e1e]" />

                  {/* Social Links */}
                  <div className="flex flex-col gap-2">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md border border-[#222222] bg-[#0A0A0A] hover:bg-[#161616] hover:border-[#333333] text-[#A1A1AA] hover:text-[#FFFFFF] text-sm font-medium transition-colors duration-150"
                    >
                      <GitHubIcon size={15} />
                      GitHub Profile
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md border border-[#222222] bg-[#0A0A0A] hover:bg-[#161616] hover:border-[#333333] text-[#A1A1AA] hover:text-[#FFFFFF] text-sm font-medium transition-colors duration-150"
                    >
                      <LinkedInIcon size={15} />
                      LinkedIn Profile
                    </a>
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
