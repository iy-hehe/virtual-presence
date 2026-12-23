"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
};

function Stagger({
  children,
  className,
  delayChildren = 0,
}: StaggerProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren },
        },
      }}
    >
      {children}
    </m.div>
  );
}

function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.32, ease: "easeOut" },
        },
      }}
    >
      {children}
    </m.div>
  );
}

export { Stagger, StaggerItem };
