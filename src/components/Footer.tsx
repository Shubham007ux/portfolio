import { personalInfo } from "../data";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-[#111111] py-8" aria-label="Footer">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left */}
          <p className="text-[#555] text-xs text-center sm:text-left">
            Built with React, TypeScript & Tailwind CSS ·{" "}
            <span className="text-[#A1A1AA]">shubham kumar © {new Date().getFullYear()}</span>
          </p>

          {/* Right */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-md border border-[#222222] bg-[#111111] flex items-center justify-center text-[#A1A1AA] hover:text-[#FFFFFF] hover:border-[#333333] transition-colors"
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={14} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-md border border-[#222222] bg-[#111111] flex items-center justify-center text-[#A1A1AA] hover:text-[#FFFFFF] hover:border-[#333333] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
