import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { personalInfo } from "../data";
import { useInView } from "../hooks/useInView";
import { GitHubIcon, LinkedInIcon } from "../components/SocialIcons";

// EmailJS configuration
// To enable: create an account at emailjs.com, set up a service + template,
// and replace these placeholder values with your actual credentials.
const EMAILJS_SERVICE_ID = "service_oa92hcg";
const EMAILJS_TEMPLATE_ID = "template_fgq60zv";
const EMAILJS_PUBLIC_KEY = "qXZn7HWpMmUVgl0jL";

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const contactLinks = [
  {
    icon: <Mail size={15} className="text-[#3B82F6] shrink-0" />,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: <Phone size={15} className="text-[#3B82F6] shrink-0" />,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
];

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState("loading");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setFormState("error");
      setErrorMessage(
        "Failed to send message. Please email me directly at " +
          personalInfo.email
      );
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-[#111111]" aria-label="Contact section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div
          ref={ref}
          className={`transition-all duration-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Section Label */}
          <div className="flex items-center gap-3 mb-10">
            <span className="text-[#3B82F6] text-xs font-mono font-medium uppercase tracking-widest">
              05 / Contact
            </span>
            <div className="flex-1 h-px bg-[#1a1a1a]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-3">
                Get in touch
              </h2>
              <p className="text-[#A1A1AA] text-base leading-7 mb-8">
                I'm actively looking for internship opportunities. Whether you
                have a question, a project idea, or just want to say hi — my
                inbox is always open.
              </p>

              {/* Contact Details */}
              <div className="space-y-4 mb-8">
                {contactLinks.map((link) => (
                  <div key={link.label} className="flex items-start gap-3">
                    <div className="mt-0.5">{link.icon}</div>
                    <div>
                      <p className="text-[#555] text-[10px] uppercase tracking-widest font-medium mb-0.5">
                        {link.label}
                      </p>
                      <a
                        href={link.href}
                        className="text-[#A1A1AA] hover:text-[#FFFFFF] text-sm transition-colors"
                      >
                        {link.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#1e1e1e] pt-6">
                <p className="text-[#555] text-[10px] uppercase tracking-widest font-medium mb-4">
                  Profiles
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-[#A1A1AA] hover:text-[#FFFFFF] text-sm transition-colors"
                  >
                    <GitHubIcon size={14} />
                    github.com/Shubham007ux
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-[#A1A1AA] hover:text-[#FFFFFF] text-sm transition-colors"
                  >
                    <LinkedInIcon size={14} />
                    linkedin.com/in/shubham-kumar-555003406
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <div className="rounded-xl border border-[#222222] bg-[#111111] p-6">
                {formState === "success" ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <CheckCircle size={22} className="text-emerald-500" />
                    </div>
                    <p className="text-[#FFFFFF] font-semibold mb-2">Message sent!</p>
                    <p className="text-[#A1A1AA] text-sm max-w-xs">
                      Thanks for reaching out. I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormState("idle")}
                      className="mt-6 px-4 py-2 rounded-md border border-[#222222] bg-[#0A0A0A] hover:bg-[#1a1a1a] text-[#A1A1AA] hover:text-[#FFFFFF] text-sm font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} noValidate>
                    <div className="space-y-4">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                        >
                          Name <span className="text-[#3B82F6]">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#222222] bg-[#0A0A0A] text-[#FFFFFF] text-sm placeholder:text-[#3a3a3a] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]/30 transition-colors"
                          disabled={formState === "loading"}
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                        >
                          Email <span className="text-[#3B82F6]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#222222] bg-[#0A0A0A] text-[#FFFFFF] text-sm placeholder:text-[#3a3a3a] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]/30 transition-colors"
                          disabled={formState === "loading"}
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                        >
                          Message <span className="text-[#3B82F6]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about the opportunity or project..."
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#222222] bg-[#0A0A0A] text-[#FFFFFF] text-sm placeholder:text-[#3a3a3a] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]/30 transition-colors resize-none"
                          disabled={formState === "loading"}
                        />
                      </div>

                      {/* Error */}
                      {formState === "error" && (
                        <div className="flex items-start gap-2.5 p-3.5 rounded-md border border-red-500/20 bg-red-500/5">
                          <AlertCircle size={14} className="text-red-400 shrink-0 mt-0.5" />
                          <p className="text-red-400 text-xs leading-relaxed">
                            {errorMessage}
                          </p>
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={
                          formState === "loading" ||
                          !formData.name ||
                          !formData.email ||
                          !formData.message
                        }
                        className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors duration-150"
                      >
                        {formState === "loading" ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
