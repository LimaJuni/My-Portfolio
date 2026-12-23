const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const slideUp = {
  initial: {
    y: "0%",
    opacity: 1,
  },
  enter: {
    y: "0%",
    opacity: 1,
  },
  exit: {
    y: "-100%",
    transition: { duration: 0.52, ease: EASE_CURTAIN },
  },
};

export const wordmark = {
  initial: {
    y: "100%",
    opacity: 0,
  },
  enter: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
  exit: {
    y: "-35%",
    opacity: 0,
    transition: { duration: 0.24, ease: EASE_OUT },
  },
};

export const caption = {
  initial: {
    opacity: 0,
    y: 6,
  },
  enter: {
    opacity: 0.55,
    y: 0,
    transition: { duration: 0.35, delay: 0.08, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18, ease: EASE_OUT },
  },
};
