"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type CSSProperties,
} from "react";

export type SignalFieldVariant =
  | "home"
  | "orbit"
  | "RPB"
  | "rpb"
  | "radial"
  | "ML"
  | "ml"
  | "network"
  | "NACA"
  | "naca"
  | "airfoil"
  | "bridge"
  | "load"
  | "pendulum"
  | "phase";

export type SignalFieldAccent = "cyan" | "violet" | "coral" | "starlight";

export interface SignalFieldNode {
  /** Stable project key, also exposed as data-node. */
  id: string;
  /** Visible project name and the default accessible link label. */
  label: string;
  /** Internal project route or an external URL. */
  href: string;
  /** Optional short instrument identifier, such as RPB. */
  code?: string;
  /** Optional factual relationship label, such as radial resistance. */
  detail?: string;
  /** Signal-family color hook; never the only accessible distinction. */
  accent?: SignalFieldAccent;
  /** Use when the visible label needs more route context. */
  ariaLabel?: string;
}

export interface SignalFieldProps {
  /** Paired aliases resolve to one CSS-ready geometry family. */
  variant?: SignalFieldVariant;
  /** Applies the compact density hook for smaller placements. */
  compact?: boolean;
  /** Hides the link layer while preserving the diagram description. */
  showNodes?: boolean;
  /** Up to four meaningful, deterministic project links. */
  nodes?: readonly SignalFieldNode[];
  /** Enables frame-limited pointer-proximity custom properties. */
  pointerReactive?: boolean;
  /** Concise equivalent description for the visual field. */
  description?: string;
  className?: string;
  id?: string;
}

type CanonicalVariant =
  | "orbit"
  | "radial"
  | "network"
  | "airfoil"
  | "load"
  | "phase";

const VARIANT_MAP: Record<SignalFieldVariant, CanonicalVariant> = {
  home: "orbit",
  orbit: "orbit",
  RPB: "radial",
  rpb: "radial",
  radial: "radial",
  ML: "network",
  ml: "network",
  network: "network",
  NACA: "airfoil",
  naca: "airfoil",
  airfoil: "airfoil",
  bridge: "load",
  load: "load",
  pendulum: "phase",
  phase: "phase",
};

const DEFAULT_DESCRIPTION =
  "A calibrated signal map connects four engineering projects through flow, data, pressure, and force pathways.";

const RING_COUNT = 4;
const FILAMENT_COUNT = 6;
const TICK_COUNT = 16;

/**
 * Deterministic, CSS-driven signal geometry. Style the `signal-field`,
 * `signal-field__geometry`, `__axis`, `__ring`, `__filament`, `__pulse`,
 * `__core`, `__readout`, `__tick`, `__nodes`, and `__node` class families in
 * globals.css. Canonical `signal-field--{orbit|radial|network|airfoil|load|phase}`
 * modifiers reorganize the same markup without adding route-specific assets.
 */
export function SignalField({
  variant = "home",
  compact = false,
  showNodes = true,
  nodes = [],
  pointerReactive = true,
  description = DEFAULT_DESCRIPTION,
  className,
  id,
}: SignalFieldProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const pendingPointerRef = useRef({ x: 0.5, y: 0.5, proximity: 0 });
  const descriptionId = useId();
  const canonicalVariant = VARIANT_MAP[variant];
  const visibleNodes = useMemo(() => nodes.slice(0, 4), [nodes]);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotion.matches;
    let documentIsHidden = document.hidden;

    const cancelPendingFrame = () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };

    const updateMotionState = () => {
      const paused = prefersReducedMotion || documentIsHidden;
      field.dataset.motion = prefersReducedMotion
        ? "reduced"
        : documentIsHidden
          ? "paused"
          : "active";
      field.style.setProperty("--signal-play-state", paused ? "paused" : "running");

      if (paused) {
        cancelPendingFrame();
        field.style.removeProperty("--signal-pointer-x");
        field.style.removeProperty("--signal-pointer-y");
        field.style.removeProperty("--signal-proximity");
      }
    };

    const commitPointer = () => {
      animationFrameRef.current = null;
      if (prefersReducedMotion || documentIsHidden) return;

      const { x, y, proximity } = pendingPointerRef.current;
      field.style.setProperty("--signal-pointer-x", x.toFixed(4));
      field.style.setProperty("--signal-pointer-y", y.toFixed(4));
      field.style.setProperty("--signal-proximity", proximity.toFixed(4));
    };

    const schedulePointerCommit = () => {
      if (animationFrameRef.current === null) {
        animationFrameRef.current = window.requestAnimationFrame(commitPointer);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerReactive || prefersReducedMotion || documentIsHidden) return;

      const bounds = field.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;

      const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
      const distanceFromCenter = Math.hypot(x - 0.5, y - 0.5);
      pendingPointerRef.current = {
        x,
        y,
        proximity: Math.max(0, 1 - distanceFromCenter / Math.SQRT1_2),
      };
      schedulePointerCommit();
    };

    const handlePointerLeave = () => {
      if (!pointerReactive || prefersReducedMotion || documentIsHidden) return;
      pendingPointerRef.current = { x: 0.5, y: 0.5, proximity: 0 };
      schedulePointerCommit();
    };

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      updateMotionState();
    };

    const handleVisibility = () => {
      documentIsHidden = document.hidden;
      updateMotionState();
    };

    updateMotionState();
    field.addEventListener("pointermove", handlePointerMove, { passive: true });
    field.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    reducedMotion.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelPendingFrame();
      field.removeEventListener("pointermove", handlePointerMove);
      field.removeEventListener("pointerleave", handlePointerLeave);
      reducedMotion.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibility);
      field.style.removeProperty("--signal-play-state");
      field.style.removeProperty("--signal-pointer-x");
      field.style.removeProperty("--signal-pointer-y");
      field.style.removeProperty("--signal-proximity");
    };
  }, [pointerReactive]);

  const rootClassName = [
    "signal-field",
    `signal-field--${canonicalVariant}`,
    compact ? "signal-field--compact" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={fieldRef}
      id={id}
      className={rootClassName}
      data-variant={canonicalVariant}
      data-compact={compact ? "true" : "false"}
      data-pointer-reactive={pointerReactive ? "true" : "false"}
      role={showNodes && visibleNodes.length > 0 ? "group" : "img"}
      aria-label={description}
      aria-describedby={descriptionId}
    >
      <p id={descriptionId} className="signal-field__description">
        {description}
      </p>

      <div className="signal-field__geometry" aria-hidden="true">
        <div className="signal-field__axes">
          <span className="signal-field__axis signal-field__axis--x" />
          <span className="signal-field__axis signal-field__axis--y" />
        </div>

        <div className="signal-field__rings">
          {Array.from({ length: RING_COUNT }, (_, index) => (
            <span
              className={`signal-field__ring signal-field__ring--${index + 1}`}
              data-ring={index + 1}
              key={`ring-${index + 1}`}
            />
          ))}
        </div>

        <div className="signal-field__filaments">
          {Array.from({ length: FILAMENT_COUNT }, (_, index) => (
            <span
              className={`signal-field__filament signal-field__filament--${index + 1}`}
              data-filament={index + 1}
              key={`filament-${index + 1}`}
            >
              <span className="signal-field__pulse" />
            </span>
          ))}
        </div>

        <div className="signal-field__ticks">
          {Array.from({ length: TICK_COUNT }, (_, index) => (
            <span
              className="signal-field__tick"
              data-tick={index + 1}
              key={`tick-${index + 1}`}
              style={{ "--signal-tick-index": index } as CSSProperties}
            />
          ))}
        </div>

        <span className="signal-field__core" />
      </div>

      {showNodes && visibleNodes.length > 0 ? (
        <nav className="signal-field__nodes" aria-label="Featured projects">
          {visibleNodes.map((node, index) => (
            <a
              className={`signal-field__node signal-field__node--${index + 1} signal-field__node--${node.accent ?? "cyan"}`}
              data-node={node.id}
              href={node.href}
              aria-label={node.ariaLabel ?? node.label}
              key={node.id}
            >
              <span className="signal-field__node-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {node.code ? (
                <span className="signal-field__node-code" aria-hidden="true">
                  {node.code}
                </span>
              ) : null}
              <span className="signal-field__node-label" aria-hidden="true">
                {node.label}
              </span>
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

export default SignalField;
