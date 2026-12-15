"use client";

import type { createComputer } from "./computer";
import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/data";
import styles from "./workstation.module.css";

const screens = skills;

export function Workstation() {
  const [index, setIndex] = useState(0);
  const stack = screens[index - 1];

  const canvas = useRef<HTMLCanvasElement>(null);
  const computer = useRef<ReturnType<typeof createComputer> | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    let active = true;
    function lost(event: Event) {
      event.preventDefault();
      setReady(false);
    }
    function restored() {
      setReady(true);
    }
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", restored);
    if (element.getContext("webgl2", { alpha: true, antialias: true })) {
      import("./computer")
        .then(({ createComputer }) => {
          if (!active) return;
          computer.current = createComputer(element);
          setReady(true);
        })
        .catch(() => setReady(false));
    }
    return () => {
      active = false;
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", restored);
      computer.current?.dispose();
      computer.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) computer.current?.screen(index);
  }, [index, ready]);

  return (
    <button
      type="button"
      className={styles.scene}
      aria-label="Cycle through my tech stack"
      onClick={(event) => {
        if (event.detail && dragged.current) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const direction =
          event.detail && ready
            ? (computer.current?.press(
                (2 * (event.clientX - rect.left)) / rect.width - 1,
                1 - (2 * (event.clientY - rect.top)) / rect.height,
              ) ?? 1)
            : 1;
        setIndex((i) => (i + direction + screens.length + 1) % (screens.length + 1));
      }}
      onPointerDown={(event) => {
        dragged.current = false;
        start.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        if (start.current) {
          const dx = event.clientX - start.current.x;
          const dy = event.clientY - start.current.y;
          if (Math.hypot(dx, dy) > 5) dragged.current = true;
          if (dragged.current) computer.current?.tilt((2 * dx) / rect.width, (2 * dy) / rect.height, true);
        } else if (event.pointerType === "mouse") {
          computer.current?.tilt(
            (2 * (event.clientX - rect.left)) / rect.width - 1,
            (2 * (event.clientY - rect.top)) / rect.height - 1,
            false,
          );
        }
      }}
      onLostPointerCapture={() => {
        start.current = null;
        computer.current?.tilt(0, 0, false);
      }}
      onPointerLeave={() => computer.current?.tilt(0, 0, false)}
    >
      <canvas ref={canvas} className={styles.canvas} aria-hidden />
      <span className="sr-only" aria-live="polite">
        {stack ? stack.group + ": " + stack.items.join(", ") : "Hello, World!"}
      </span>
      {!ready && (
        <>
          <span className={styles.model} aria-hidden>
            <span className={styles.shadow} />
            <span className={styles.top} />
            <span className={styles.side}>
              <span>{"</>"}</span>
            </span>
            <span className={styles.front}>
              <span className={styles.screen}>
                {stack ? (
                  <>
                    <strong>$ ls ./{stack.group.toLowerCase().split(" ")[0]}</strong>
                    {stack.items.join("  ")}
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 22 12" width="62%" fill="currentColor" aria-hidden>
                      <path d="M4 2h2v2H4v2H2v1h2v2h2v2H4V9H2V7H0V6h2V4h2zM18 2h-2v2h2v2h2v1h-2v2h-2v2h2V9h2V7h2V6h-2V4h-2z" />
                      <path d="M8 2h2v4H8zM12 2h2v4h-2zM8 8h2v1h2V8h2v2h-2v1h-2v-1H8z" />
                    </svg>
                    <strong>
                      Hello, World!<span className="caret">_</span>
                    </strong>
                  </>
                )}
              </span>
              <span className={styles.panel}>
                PK–01 <span />
              </span>
            </span>
            <span className={styles.keyboard} aria-hidden>
              {Array.from({ length: 34 }, (_, i) => (
                <span key={i} />
              ))}
            </span>
          </span>

          <span className={styles.star} aria-hidden>
            ✦
          </span>
          <span className={styles.spark} aria-hidden>
            ✦
          </span>
        </>
      )}
      <span className={styles.hint}>{ready ? "Drag · " : ""}Click for stack</span>
    </button>
  );
}
