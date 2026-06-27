import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 w-9 h-9 rounded-md border border-[#222222] bg-[#111111] hover:bg-[#1a1a1a] hover:border-[#333333] flex items-center justify-center text-[#A1A1AA] hover:text-[#FFFFFF] transition-all duration-150 shadow-lg shadow-black/20"
      aria-label="Scroll to top"
    >
      <ArrowUp size={15} strokeWidth={2} />
    </button>
  );
}
