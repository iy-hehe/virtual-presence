"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  /**
   * "mount" animates immediately (for above-the-fold content), while "view"
   * waits until the element enters the viewport.
   */
  trigger?: "mount" | "view";
};

function Reveal({
  children,
  className,
  delay = 0,
  distance = 16,
  trigger = "view",
}: RevealProps) {
  if (trigger === "mount") {
    return (
      <m.div
        className={className}
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay, ease: "easeOut" }}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}

export { Reveal };
