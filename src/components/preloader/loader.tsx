"use client";
import styles from "./style.module.scss";
import { motion } from "motion/react";
import { slideUp, wordmark, caption } from "./anim";
import { usePreloader } from ".";
import { config } from "@/data/config";

export default function Index() {
  const { loadingPercent } = usePreloader();
  const progress = Math.min(1, Math.max(0.08, loadingPercent / 100));

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.introduction}
      aria-hidden="true"
    >
      <div className={styles.ambient} />
      <div className={styles.center}>
        <div className={styles.wordmarkMask}>
          <motion.span
            variants={wordmark}
            initial="initial"
            animate="enter"
            exit="exit"
            className={`${styles.wordmark} font-display`}
          >
            {config.displayName}
          </motion.span>
        </div>

        <div className={styles.track}>
          <motion.div
            className={styles.bar}
            initial={{ scaleX: 0.08 }}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <motion.span
          variants={caption}
          initial="initial"
          animate="enter"
          exit="exit"
          className={styles.caption}
        >
          Software · DevOps · AI
        </motion.span>
      </div>
    </motion.div>
  );
}
