import { ExternalLink, Star, GitFork, ChevronRight } from "lucide-react";
import { projects } from "../data";
import { useInView } from "../hooks/useInView";
import { GitHubIcon, ExternalLinkIcon } from "../components/SocialIcons";

const techDotColor: Record<string, string> = {
  "React": "#61DAFB",
  "Node.js": "#8CC84B",
  "Express.js": "#808080",
  "MongoDB": "#47A248",
  "Tailwind CSS": "#38BDF8",
  "Socket.io": "#010101",
  "AI/ML APIs": "#A78BFA",
  "JavaScript": "#F7DF1E",
};

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const { ref, inView } = useInView(0.1);

  return (
    <article
      ref={ref}
      className={`rounded-xl border border-[#222222] bg-[#111111] overflow-hidden flex flex-col transition-all duration-500 hover:border-[#2a2a2a] ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {/* Repo Header */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Repo icon */}
            <svg
              viewBox="0 0 16 16"
              fill="#A1A1AA"
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
            </svg>
            <h3 className="text-[#3B82F6] font-semibold text-sm truncate">
              Shubham007ux /&nbsp;
              <span className="font-bold">{project.name}</span>
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#222222] text-[#A1A1AA] text-[10px] font-medium shrink-0">
            Public
          </span>
        </div>

        <p className="text-[#A1A1AA] text-xs leading-relaxed mb-3">
          {project.tagline}
        </p>

        {/* Repo stats */}
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[#A1A1AA] text-xs">
            <Star size={11} />
            {project.stars}
          </span>
          <span className="flex items-center gap-1 text-[#A1A1AA] text-xs">
            <GitFork size={11} />
            {Math.floor(project.stars / 2)}
          </span>
          <span className="flex items-center gap-1 text-[#A1A1AA] text-xs">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{
                background: techDotColor[project.language] ?? "#A1A1AA",
              }}
            />
            {project.language}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 border-t border-[#1a1a1a]" />

      {/* Content */}
      <div className="px-5 py-4 flex-1 space-y-4">
        {/* Problem */}
        <div>
          <p className="text-[#3a3a3a] text-[10px] uppercase tracking-widest font-semibold mb-1.5">
            Problem
          </p>
          <p className="text-[#A1A1AA] text-[13px] leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Solution */}
        <div>
          <p className="text-[#3a3a3a] text-[10px] uppercase tracking-widest font-semibold mb-1.5">
            Solution
          </p>
          <p className="text-[#A1A1AA] text-[13px] leading-relaxed">
            {project.solution}
          </p>
        </div>

        {/* Key Features */}
        <div>
          <p className="text-[#3a3a3a] text-[10px] uppercase tracking-widest font-semibold mb-2">
            Key Features
          </p>
          <ul className="space-y-1.5">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <ChevronRight
                  size={11}
                  className="text-[#3B82F6] mt-[3px] shrink-0"
                />
                <span className="text-[#A1A1AA] text-[13px] leading-relaxed">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1e1e1e] bg-[#0A0A0A] text-[#A1A1AA] text-[11px] font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 pb-5 pt-3 flex items-center gap-2.5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 flex-1 justify-center px-3.5 py-2 rounded-md border border-[#222222] bg-[#0A0A0A] hover:bg-[#161616] hover:border-[#333333] text-[#A1A1AA] hover:text-[#FFFFFF] text-xs font-medium transition-colors duration-150"
          aria-label={`View ${project.name} source code on GitHub`}
        >
          <GitHubIcon size={13} />
          View Source
        </a>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 flex-1 justify-center px-3.5 py-2 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-medium transition-colors duration-150"
          aria-label={`Open ${project.name} live demo`}
        >
          <ExternalLinkIcon size={12} />
          Live Demo
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const { ref, inView } = useInView(0.05);

  return (
    <section
      id="projects"
      className="py-24 border-t border-[#111111]"
      aria-label="Projects section"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        {/* Section header */}
        <div
          ref={ref}
          className={`transition-all duration-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center gap-3 mb-10">
            <span className="text-[#3B82F6] text-xs font-mono font-medium uppercase tracking-widest">
              03 / Projects
            </span>
            <div className="flex-1 h-px bg-[#1a1a1a]" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-3">
                Shipped projects
              </h2>
              <p className="text-[#A1A1AA] text-base max-w-xl">
                Real applications built from scratch, deployed to production,
                and solving actual user problems.
              </p>
            </div>
            <a
              href="https://github.com/Shubham007ux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#222222] bg-[#111111] hover:bg-[#1a1a1a] hover:border-[#333333] text-[#A1A1AA] hover:text-[#FFFFFF] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <GitHubIcon size={13} />
              All Repositories
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
