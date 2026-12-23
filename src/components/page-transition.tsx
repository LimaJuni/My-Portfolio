"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type TransitionPhase = "idle" | "entering" | "revealing";

const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/gallery": "Gallery",
  "/achievements": "Achievements",
  "/resume": "Resume",
  "/contact": "Contact",
};

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function getRouteLabel(path: string): string {
  const normalized = normalizePath(path);
  if (ROUTE_LABELS[normalized]) return ROUTE_LABELS[normalized];
  const segment = normalized.split("/").filter(Boolean)[0];
  if (!segment) return "Home";
  return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
}

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const { reducedMotion } = usePerfProfile();

  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [label, setLabel] = useState<string>(() => getRouteLabel(pathname));
  const [transitionKey, setTransitionKey] = useState(0);

  const prevPathnameRef = useRef<string>(normalizePath(pathname));
  const revealTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  // Intercept internal link clicks to provide instant, smooth transition feedback
  // before the destination route finishes rendering.
  useEffect(() => {
    if (reducedMotion) return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePath(url.pathname);
      const currentPath = normalizePath(window.location.pathname);

      // Same-page navigation (including hash jumps like /#skills) should scroll directly.
      if (nextPath === currentPath) return;

      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
      if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current);

      setLabel(getRouteLabel(nextPath));
      setPhase("entering");

      // Safety fallback in case navigation is aborted or blocked.
      safetyTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
      }, 4500);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [reducedMotion]);

  // Complete the transition smoothly when the destination route arrives.
  useEffect(() => {
    const normalized = normalizePath(pathname);
    if (prevPathnameRef.current === normalized) return;

    prevPathnameRef.current = normalized;

    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (revealTimerRef.current) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }

    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }

    if (reducedMotion) {
      setPhase("idle");
      return;
    }

    setLabel(getRouteLabel(normalized));
    setTransitionKey((k) => k + 1);
    setPhase("revealing");

    revealTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
    }, 460);
  }, [pathname, reducedMotion]);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
      if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current);
    };
  }, []);

  const showBar = !reducedMotion && phase !== "idle";
  const showVeil = !reducedMotion && phase !== "idle";
  const hasNavigated = transitionKey > 0;

  return (
    <>
      {/* Sleek 2px top progress hairline for instant tactile route feedback */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            key="route-progress-bar"
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-[2px] z-[1150] pointer-events-none origin-left bg-foreground/90"
            initial={{ scaleX: 0.06, opacity: 1 }}
            animate={
              phase === "entering"
                ? {
                    scaleX: 0.78,
                    opacity: 1,
                    transition: { duration: 0.55, ease: EASE_OUT },
                  }
                : {
                    scaleX: 1,
                    opacity: 0,
                    transition: {
                      scaleX: { duration: 0.22, ease: EASE_OUT },
                      opacity: { duration: 0.2, delay: 0.14, ease: "easeOut" },
                    },
                  }
            }
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          />
        )}
      </AnimatePresence>

      {/* Architectural frosted veil that lifts smoothly to reveal the incoming page */}
      <AnimatePresence>
        {showVeil && (
          <motion.div
            key="route-transition-veil"
            aria-hidden="true"
            className="fixed inset-0 z-[1100] pointer-events-none flex items-center justify-center bg-background/95 backdrop-blur-xl will-change-transform"
            initial={{ opacity: phase === "revealing" ? 1 : 0, y: "0%" }}
            animate={
              phase === "entering"
                ? {
                    opacity: 1,
                    y: "0%",
                    transition: { duration: 0.16, ease: EASE_OUT },
                  }
                : {
                    opacity: 1,
                    y: "-100%",
                    transition: { duration: 0.44, ease: EASE_CURTAIN },
                  }
            }
            exit={{
              opacity: 0,
              transition: { duration: 0.15, ease: "easeOut" },
            }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(55% 40% at 50% 50%, hsl(var(--foreground) / 0.045) 0%, transparent 72%)",
              }}
            />
            <motion.div
              className="relative z-10 flex flex-col items-center gap-3 px-6"
              initial={{ opacity: phase === "revealing" ? 1 : 0, y: phase === "revealing" ? 0 : 8 }}
              animate={
                phase === "entering"
                  ? {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.18, ease: EASE_OUT },
                    }
                  : {
                      opacity: 0,
                      y: -14,
                      transition: { duration: 0.22, ease: EASE_OUT },
                    }
              }
            >
              <span className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.22em] text-foreground">
                {label}
              </span>
              <span className="h-[1px] w-12 bg-foreground/30 rounded-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Incoming page content: opacity-only fade so fixed/sticky descendants stay intact */}
      <motion.div
        key={`route-${transitionKey}`}
        initial={!reducedMotion && hasNavigated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.36, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </>
  );
}
