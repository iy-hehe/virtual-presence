"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import {
  workflowSteps,
  type SystemState,
  type WorkflowStep,
} from "@/features/landing/components/workflow-data";
import { cn } from "@/lib/utils";

const systemStateLabel: Record<SystemState, string> = {
  empty: "Kosong",
  waiting: "Menunggu",
  checking: "Memeriksa",
  decided: "Selesai",
};

function DevicePane({ step }: { step: WorkflowStep }) {
  const active = step.side === "device";
  return (
    <div
      className={cn(
        "flex min-h-[260px] flex-col rounded-[24px] border bg-white p-5 transition-colors duration-200 sm:p-6",
        active
          ? "border-ink ring-2 ring-ink ring-offset-2 ring-offset-white"
          : "border-line-strong",
      )}
    >
      <div className="flex items-center justify-between gap-2 text-[14px] leading-[1.4]">
        <span className="font-semibold text-ink">Di perangkat ini</span>
        <span className="text-[13px] leading-[1.4] text-muted">
          {active
            ? "Langkah aktif"
            : step.device.state === "received"
              ? "Selesai"
              : "Menunggu"}
        </span>
      </div>

      <p className="mt-8 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-ink">
        {step.device.frameLabel}
      </p>
      <p className="mt-2 text-[15px] leading-[1.5] text-muted">
        {step.device.frameHint}
      </p>
    </div>
  );
}

function SystemPane({ step }: { step: WorkflowStep }) {
  const active = step.side === "system";
  return (
    <div
      className={cn(
        "flex min-h-[260px] flex-col rounded-[24px] border bg-ink p-5 text-white transition-colors duration-200 sm:p-6",
        active
          ? "border-ink ring-2 ring-ink ring-offset-2 ring-offset-white"
          : "border-ink",
      )}
    >
      <div className="flex items-center justify-between gap-2 text-[14px] leading-[1.4]">
        <span className="font-semibold text-white">Di sistem</span>
        <span className="text-[13px] leading-[1.4] text-white/65">
          {active ? "Langkah aktif" : systemStateLabel[step.system.state]}
        </span>
      </div>

      <div className="mt-8">
        <p className="text-[13px] leading-[1.4] text-white/65">
          Status permintaan
        </p>
        <p className="mt-1 text-[20px] leading-[1.3] font-semibold text-white">
          {step.system.status}
        </p>
      </div>

      <dl className="mt-5">
        <div className="flex items-baseline justify-between gap-3 border-t border-white/15 py-3">
          <dt className="text-[14px] leading-[1.4] text-white/65">
            Pemeriksaan wajah
          </dt>
          <dd className="text-right text-[14px] leading-[1.4] font-semibold text-white">
            {step.system.faceCheck}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3 border-t border-white/15 pt-3">
          <dt className="text-[14px] leading-[1.4] text-white/65">
            Kehadiran
          </dt>
          <dd className="text-right text-[14px] leading-[1.4] font-semibold text-white">
            {step.system.attendance}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function WorkflowExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasMounted = useRef(false);
  const stageControls = useAnimationControls();
  const activeStep = workflowSteps[activeIndex];

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    if (reduceMotion) {
      stageControls.set({ opacity: 1, y: 0 });
      return;
    }

    stageControls.set({ opacity: 0.55, y: 6 });
    void stageControls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
    });
  }, [activeIndex, reduceMotion, stageControls]);

  const selectStep = (index: number) => {
    setActiveIndex(index);
  };

  const moveFocus = (index: number) => {
    const next = (index + workflowSteps.length) % workflowSteps.length;
    setActiveIndex(next);
    requestAnimationFrame(() => tabRefs.current[next]?.focus());
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        moveFocus(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        moveFocus(index - 1);
        break;
      case "Home":
        event.preventDefault();
        moveFocus(0);
        break;
      case "End":
        event.preventDefault();
        moveFocus(workflowSteps.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.48fr)] xl:gap-10">
      <div
        role="tablist"
        aria-label="Langkah alur presensi"
        className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
      >
        {workflowSteps.map((step, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={step.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`workflow-tab-${step.id}`}
              aria-selected={selected}
              aria-controls="workflow-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectStep(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "group flex min-h-[60px] w-full items-center gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors duration-200 sm:last:col-span-2 lg:last:col-span-1",
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-line-strong bg-white text-ink hover:border-ink hover:bg-surface",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "text-[13px] leading-none font-semibold tabular-nums",
                  selected ? "text-white/65" : "text-muted",
                )}
              >
                {step.number}
              </span>
              <span className="min-w-0 flex-1 text-[16px] leading-[1.35] font-medium">
                {step.title}
              </span>
              <span
                className={cn(
                  "hidden shrink-0 text-[13px] leading-none xl:inline",
                  selected ? "text-white/65" : "text-muted",
                )}
              >
                {step.side === "device" ? "Perangkat" : "Sistem"}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="workflow-panel"
        aria-labelledby={`workflow-tab-${activeStep.id}`}
        tabIndex={0}
        className="min-w-0 rounded-[16px]"
      >
        <motion.div initial={false} animate={stageControls}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] leading-[1.4]">
            <p className="font-medium text-muted">
              Langkah {activeStep.number} dari 5
            </p>
            <p className="text-muted">{activeStep.actor}</p>
          </div>

          <h3 className="card-title mt-3 text-ink">{activeStep.title}</h3>
          <p className="body-small mt-2 max-w-[44rem] text-muted">
            {activeStep.summary}
          </p>

          <div className="relative mt-6 grid gap-3 md:grid-cols-2 md:gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 flex-col items-center md:flex"
            >
              <span className="w-px flex-1 bg-line-strong" />
              <span className="my-2 rounded-full bg-white px-1.5 py-1 text-[12px] leading-none font-semibold whitespace-nowrap text-muted [writing-mode:vertical-rl]">
                Garis keputusan
              </span>
              <span className="w-px flex-1 bg-line-strong" />
            </div>

            <DevicePane step={activeStep} />

            <div
              aria-hidden="true"
              className="flex items-center gap-3 py-0.5 text-[13px] leading-none font-semibold text-muted md:hidden"
            >
              <span className="h-px flex-1 bg-line-strong" />
              Garis keputusan
              <span className="h-px flex-1 bg-line-strong" />
            </div>

            <SystemPane step={activeStep} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
