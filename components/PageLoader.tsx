"use client";

import React, { useEffect, useState } from "react";

export const PageLoader = () => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let finished = false;
    let rafId = 0;
    const startTime = performance.now();
    const minDuration = 650;

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      window.setTimeout(() => {
        setIsExiting(true);
        window.setTimeout(() => {
          setIsDone(true);
        }, 500);
      }, 160);
    };

    const tick = (now: number) => {
      if (finished) return;
      const elapsed = now - startTime;
      const target = Math.min(92, Math.floor((elapsed / minDuration) * 92));
      setProgress(target);

      if (elapsed >= minDuration && document.readyState === "complete") {
        finishLoading();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onLoad = () => {
      const elapsed = performance.now() - startTime;
      if (elapsed >= minDuration) {
        finishLoading();
      } else {
        window.setTimeout(finishLoading, minDuration - elapsed);
      }
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Safety fallback so loader never hangs
    const fallbackTimer = window.setTimeout(finishLoading, 1800);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-main text-text-primary transition-all duration-500 ease-in-out ${
        isExiting ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      {/* Subtle Brand Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle, #d01300 0%, transparent 70%)" }}
      />

      {/* Creative Orbital Emblem */}
      <div className="relative flex items-center justify-center w-20 h-20 mb-6">
        <span className="absolute inset-0 rounded-full border-2 border-[#d01300]/20" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#d01300] animate-spin" />
        <span className="absolute inset-2.5 rounded-full border border-dashed border-[#d01300]/45 animate-[spin_3s_linear_infinite_reverse]" />
        <span className="font-heading text-xl font-bold tracking-wider text-text-primary">
          N<span className="text-[#d01300]">.</span>
        </span>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col items-center gap-1.5 mb-5">
        <span className="font-heading text-lg sm:text-xl font-bold tracking-[0.28em] uppercase text-text-primary">
          NOURELDEEN<span className="text-[#d01300]">.</span>
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-text-muted">
          QA &bull; Automation &bull; Frontend
        </span>
      </div>

      {/* Sleek Progress Track */}
      <div className="w-44 sm:w-52 flex flex-col items-center gap-2">
        <div className="w-full h-1 rounded-full bg-surface-card-border overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-150 ease-out"
            style={{
              width: `${progress}%`,
              backgroundColor: "#d01300",
              boxShadow: "0 0 12px rgba(208, 19, 0, 0.7)",
            }}
          />
        </div>
        <span className="font-mono text-[11px] text-text-muted tabular-nums">
          {progress}%
        </span>
      </div>
    </div>
  );
};

export default PageLoader;
