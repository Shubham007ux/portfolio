import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { scrollToSection } from "../utils/scrollTo";
import { personalInfo } from "../data";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useScrollSpy(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#222222]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
            aria-label="Go to top"
          >
            <div className="w-7 h-7 bg-[#3B82F6] rounded-md flex items-center justify-center shrink-0">
              <span className="text-white text-sm font-bold leading-none">S</span>
            </div>
            <span className="text-[#FFFFFF] font-semibold text-sm tracking-tight">
              shubham kumar
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  activeSection === link.id
                    ? "text-[#FFFFFF] bg-[#1a1a1a]"
                    : "text-[#A1A1AA] hover:text-[#FFFFFF] hover:bg-[#111111]"
                }`}
                aria-current={activeSection === link.id ? "page" : undefined}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.resumeUrl}
              download="Shubham_Kumar_Resume.pdf"
              className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors duration-150"
              aria-label="Download Resume"
            >
              <Download size={14} strokeWidth={2.5} />
              Resume
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-md text-[#A1A1AA] hover:text-[#FFFFFF] hover:bg-[#111111] transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#222222] bg-[#0A0A0A]">
          <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "text-[#FFFFFF] bg-[#1a1a1a]"
                    : "text-[#A1A1AA] hover:text-[#FFFFFF]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-3 pt-3 border-t border-[#222222]">
              <a
                href={personalInfo.resumeUrl}
                download="Shubham_Kumar_Resume.pdf"
                className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors"
              >
                <Download size={14} strokeWidth={2.5} />
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
