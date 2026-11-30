"use client";

import { useEffect, useRef } from "react";

const CELL_SIZE = 48;
const SPEED_PX_PER_SEC = 14;
const WAVE_SPEED = 0.75;
const CURSOR_RADIUS = 170;

export function CyberGridBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let isDark = colorSchemeQuery.matches;
    let reducedMotion = reducedMotionQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastTimestamp: number | null = null;
    let isVisible = true;
    let rafId: number | null = null;

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (dtSeconds: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion && dtSeconds > 0) {
        elapsed += dtSeconds;
      }

      const rgb = isDark ? "59, 130, 246" : "37, 99, 235";
      const lineAlpha = isDark ? 0.11 : 0.08;
      const waveMaxAlpha = isDark ? 0.07 : 0.045;
      const cursorMaxAlpha = isDark ? 0.25 : 0.16;

      const cols = Math.ceil(width / CELL_SIZE) + 2;
      const rows = Math.ceil(height / CELL_SIZE) + 2;

      const travel = reducedMotion ? 0 : elapsed * SPEED_PX_PER_SEC;
      const cellShift = Math.floor(travel / CELL_SIZE);
      const offset = travel - cellShift * CELL_SIZE;

      // 1. Seamless wave tiles + cursor spotlight (world-indexed so wrap never jumps)
      for (let r = -1; r < rows; r++) {
        const y = r * CELL_SIZE + offset;
        const worldR = r - cellShift;

        for (let c = -1; c < cols; c++) {
          const x = c * CELL_SIZE + offset;
          const worldC = c - cellShift;

          let alpha = 0;
          if (!reducedMotion) {
            const wavePulse = Math.sin(
              worldC * 0.35 + worldR * 0.35 - elapsed * WAVE_SPEED
            );
            alpha = Math.max(0, wavePulse * waveMaxAlpha);
          }

          if (pointer.active) {
            const centerX = x + CELL_SIZE / 2;
            const centerY = y + CELL_SIZE / 2;
            const dist = Math.hypot(centerX - pointer.x, centerY - pointer.y);
            if (dist < CURSOR_RADIUS) {
              alpha += (1 - dist / CURSOR_RADIUS) * cursorMaxAlpha;
            }
          }

          if (alpha > 0.01) {
            ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.32, alpha)})`;
            ctx.fillRect(x + 1.5, y + 1.5, CELL_SIZE - 3, CELL_SIZE - 3);
          }
        }
      }

      // 2. Smooth sub-pixel grid lines (no Math.round snapping jitter)
      ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let c = -1; c <= cols; c++) {
        const x = c * CELL_SIZE + offset;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }

      for (let r = -1; r <= rows; r++) {
        const y = r * CELL_SIZE + offset;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }

      ctx.stroke();
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible || rafId !== null) return;
      const tick = (timestamp: number) => {
        if (lastTimestamp === null) {
          lastTimestamp = timestamp;
        }
        // Clamp delta so switching tabs doesn't cause a sudden jump
        const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
        lastTimestamp = timestamp;

        drawFrame(dt);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const inBounds =
        x >= -CURSOR_RADIUS &&
        x <= rect.width + CURSOR_RADIUS &&
        y >= -CURSOR_RADIUS &&
        y <= rect.height + CURSOR_RADIUS;

      pointer.x = x;
      pointer.y = y;
      pointer.active = inBounds;

      if (reducedMotion) {
        drawFrame(0);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (reducedMotion) {
        drawFrame(0);
      }
    };

    const handleColorSchemeChange = (e: MediaQueryListEvent) => {
      isDark = e.matches;
      if (reducedMotion) drawFrame(0);
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    colorSchemeQuery.addEventListener("change", handleColorSchemeChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      colorSchemeQuery.removeEventListener("change", handleColorSchemeChange);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
