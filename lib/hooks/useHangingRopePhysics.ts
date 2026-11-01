"use client";

import {
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import {
  createRope,
  stepRope,
  wakeRope,
  pullLastPoint,
  applyFlick,
  addImpulse,
  settleRope,
  calculateCardTransform,
  buildRopeSvgPath,
  calculateDynamicShadow,
  FIXED_TIMESTEP,
  type RopeState,
} from "@/lib/physics/rope";

interface UseHangingRopePhysicsOptions {
  containerRef: RefObject<HTMLDivElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
  containerWidth: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  wakeTrigger?: unknown;
}

export function useHangingRopePhysics({
  containerRef,
  cardRef,
  containerWidth,
  isMobile,
  prefersReducedMotion,
  wakeTrigger,
}: UseHangingRopePhysicsOptions) {
  const rafIdRef = useRef<number | null>(null);

  // Physics State in Ref (No re-renders per physics tick)
  const isDraggingRef = useRef(false);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 150, y: 220 });
  const pointerHistoryRef = useRef<
    Array<{ x: number; y: number; time: number }>
  >([]);
  const smoothedTiltRef = useRef(0);
  const lastTimeRef = useRef<number>(0);
  const accumulatorRef = useRef(0);

  const ropeLength = isMobile ? 160 : 220;
  const ropeRef = useRef<RopeState>(
    createRope(containerWidth / 2, 0, ropeLength, 7, true)
  );

  // Keep rope length & anchor in sync with dimensions
  useEffect(() => {
    const currentRope = ropeRef.current;
    const anchorX = containerWidth / 2;
    currentRope.points[0].x = anchorX;
    currentRope.points[0].oldX = anchorX;
    currentRope.totalLength = ropeLength;
    currentRope.segmentLength = ropeLength / (currentRope.points.length - 1);
  }, [containerWidth, ropeLength]);

  // Wake rope when wake trigger changes
  useEffect(() => {
    if (prefersReducedMotion) return;
    wakeRope(ropeRef.current);
    addImpulse(ropeRef.current, (Math.random() - 0.5) * 8);
  }, [wakeTrigger, prefersReducedMotion]);

  // Physics Simulation Loop (RAF)
  useEffect(() => {
    if (prefersReducedMotion) {
      settleRope(ropeRef.current);
      return;
    }

    const svgPathEl = containerRef.current?.querySelector(
      "path.rope-path"
    ) as SVGPathElement | null;
    const cardEl = cardRef.current;

    const animate = (currentTime: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = currentTime;
      }
      const frameTime = Math.min(
        (currentTime - lastTimeRef.current) / 1000,
        0.1
      );
      lastTimeRef.current = currentTime;
      accumulatorRef.current += frameTime;

      const rope = ropeRef.current;

      while (accumulatorRef.current >= FIXED_TIMESTEP) {
        if (isDraggingRef.current) {
          pullLastPoint(
            rope,
            pointerTargetRef.current.x,
            pointerTargetRef.current.y
          );
        }

        stepRope(rope, FIXED_TIMESTEP);
        accumulatorRef.current -= FIXED_TIMESTEP;
      }

      // Update DOM directly via ref
      if (svgPathEl) {
        svgPathEl.setAttribute("d", buildRopeSvgPath(rope.points));
      }

      if (cardEl) {
        const { x, y, rotation, smoothedTilt } = calculateCardTransform(
          rope,
          smoothedTiltRef.current,
          frameTime
        );
        smoothedTiltRef.current = smoothedTilt;

        cardEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, 0) rotate(${rotation.toFixed(2)}deg)`;
        cardEl.style.boxShadow = calculateDynamicShadow(rotation);
      }

      if (!rope.isSleeping || isDraggingRef.current) {
        rafIdRef.current = requestAnimationFrame(animate);
      } else {
        rafIdRef.current = null;
      }
    };

    if (rafIdRef.current === null) {
      lastTimeRef.current = 0;
      rafIdRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [containerRef, cardRef, containerWidth, prefersReducedMotion]);

  const ensureLoopRunning = useCallback(() => {
    if (prefersReducedMotion) return;
    wakeRope(ropeRef.current);
    if (rafIdRef.current === null) {
      lastTimeRef.current = 0;
      rafIdRef.current = requestAnimationFrame((now) => {
        lastTimeRef.current = now;
      });
    }
  }, [prefersReducedMotion]);

  // Pointer event handlers
  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      if (
        (e.target as HTMLElement).closest("button, a, input, [role='radio']")
      ) {
        return;
      }

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      isDraggingRef.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      pointerTargetRef.current = { x: relX, y: relY };
      pointerHistoryRef.current = [
        { x: relX, y: relY, time: performance.now() },
      ];

      ensureLoopRunning();
    },
    [containerRef, prefersReducedMotion, ensureLoopRunning]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      pointerTargetRef.current = { x: relX, y: relY };
      pointerHistoryRef.current.push({
        x: relX,
        y: relY,
        time: performance.now(),
      });

      if (pointerHistoryRef.current.length > 5) {
        pointerHistoryRef.current.shift();
      }
    },
    [containerRef]
  );

  const handlePointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      const history = pointerHistoryRef.current;
      if (history.length >= 2) {
        const oldest = history[0];
        const newest = history[history.length - 1];
        const dt = Math.max((newest.time - oldest.time) / 1000, 0.016);
        const vx = ((newest.x - oldest.x) / dt) * 0.12;
        const vy = ((newest.y - oldest.y) / dt) * 0.12;
        applyFlick(ropeRef.current, vx, vy);
      }

      pointerHistoryRef.current = [];
      ensureLoopRunning();
    },
    [ensureLoopRunning]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rope = ropeRef.current;
      let handled = true;

      switch (e.key) {
        case "ArrowLeft":
          addImpulse(rope, -14);
          break;
        case "ArrowRight":
          addImpulse(rope, 14);
          break;
        case "ArrowUp":
          addImpulse(rope, 0, -12);
          break;
        case "ArrowDown":
          addImpulse(rope, 0, 12);
          break;
        case " ":
        case "Enter":
          addImpulse(rope, (Math.random() - 0.5) * 20);
          break;
        case "Escape":
        case "Home":
          settleRope(rope);
          break;
        default:
          handled = false;
      }

      if (handled) {
        e.preventDefault();
        ensureLoopRunning();
      }
    },
    [prefersReducedMotion, ensureLoopRunning]
  );

  return {
    ropeRef,
    ropeLength,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
    ensureLoopRunning,
  };
}
