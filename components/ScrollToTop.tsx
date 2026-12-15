"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const WavePaths = ({ fill }: { fill: string }) => (
  <>
    <path
      d="M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z"
      fill={fill}
    />
    <path
      d="M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z"
      fill={fill}
    />
    <path
      d="M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z"
      fill={fill}
    />
    <path
      d="M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z"
      fill={fill}
    />
  </>
);

export const ScrollToTop = () => {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    setMounted(true);
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY || 0;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const percent =
            docHeight > 0
              ? Math.min(Math.max(Math.floor((scrollTop / docHeight) * 100), 0), 100)
              : 0;
          setScrollPercent(percent);

          const visible = scrollTop >= 200;
          setIsVisible((prev) => (prev !== visible ? visible : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  if (!mounted) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-5 end-5 z-50 h-11 w-11 sm:h-[55px] sm:w-[55px] rounded-full bg-white/30 dark:bg-black/30 backdrop-blur-md border border-black/15 dark:border-white/20 overflow-hidden shadow-[0_8px_30px_rgba(208,19,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:-translate-y-[15%] active:scale-95 transition-all duration-300 cursor-pointer ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Centered Up Arrow */}
      <span
        className={`absolute inset-0 z-10 flex items-center justify-center transition-colors duration-300 ${
          scrollPercent >= 45 ? "text-white" : "text-text-primary"
        }`}
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </span>

      {/* Rising Liquid Water Fill */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-[2] w-full h-full transition-transform duration-300 ease-out"
        style={{
          backgroundColor: "#d01300",
          transform: `translate(0px, ${100 - scrollPercent}%)`,
        }}
      >
        <svg
          viewBox="0 0 560 20"
          className="scroll-water-wave-back absolute bottom-full right-0 w-[200%] h-auto block"
          preserveAspectRatio="none"
        >
          <WavePaths fill="rgba(208, 19, 0, 0.55)" />
        </svg>
        <svg
          viewBox="0 0 560 20"
          className="scroll-water-wave-front absolute bottom-full left-0 w-[200%] h-auto -mb-[1px] block"
          preserveAspectRatio="none"
        >
          <WavePaths fill="#d01300" />
        </svg>
      </span>
    </button>
  );
};

export default ScrollToTop;
