"use client";
import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
  useRef,
  useCallback,
} from "react";
import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

import Loader from "./loader";
import gsap from "gsap";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};
const INITIAL: PreloaderContextType = {
  isLoading: true,
  loadingPercent: 0,
  bypassLoading: () => {},
};
export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

type PreloaderProps = {
  children: ReactNode;
  disabled?: boolean;
};

export const usePreloader = () => {
  const context = useContext(preloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};
const LOADING_TIME = 0.75;
const MIN_DISPLAY_MS = 220;

function Preloader({ children, disabled = false }: PreloaderProps) {
  const pathname = usePathname();
  // The initial entrance masks only the 3D keyboard scene on `/`.
  // Subpages use PageTransition directly without an extra blocking splash.
  const skip = disabled || pathname !== "/";

  const [isLoading, setIsLoading] = useState(!skip);
  const [loadingPercent, setLoadingPercent] = useState(skip ? 100 : 0);
  const loadingTween = useRef<gsap.core.Tween | null>(null);
  const dismissTimer = useRef<number | null>(null);
  const mountedAt = useRef<number>(0);

  // On low-end / reduced-motion devices the 3D scene is never loaded, so
  // bypass immediately instead of waiting on the splash.
  const { disable3D, reducedMotion, ready: perfReady } = usePerfProfile();

  const finishLoading = useCallback(() => {
    loadingTween.current?.kill();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  const bypassLoading = useCallback(() => {
    if (reducedMotion || disable3D) {
      finishLoading();
      return;
    }
    const elapsed = Date.now() - mountedAt.current;
    const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
    if (remaining === 0) {
      finishLoading();
      return;
    }
    if (dismissTimer.current) window.clearTimeout(dismissTimer.current);
    dismissTimer.current = window.setTimeout(finishLoading, remaining);
  }, [disable3D, finishLoading, reducedMotion]);

  useEffect(() => {
    if (perfReady && (disable3D || reducedMotion)) finishLoading();
  }, [perfReady, disable3D, reducedMotion, finishLoading]);

  const loadingPercentRef = useRef<{ value: number }>({ value: 0 });
  useEffect(() => {
    if (skip) return;
    mountedAt.current = Date.now();
    loadingTween.current = gsap.to(loadingPercentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "power2.out",
      onUpdate: () => {
        setLoadingPercent(loadingPercentRef.current.value);
      },
      onComplete: () => {
        setIsLoading(false);
      },
    });
    return () => {
      loadingTween.current?.kill();
      if (dismissTimer.current) window.clearTimeout(dismissTimer.current);
    };
  }, [skip]);

  return (
    <preloaderContext.Provider
      value={{ isLoading, bypassLoading, loadingPercent }}
    >
      <AnimatePresence mode="wait">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
