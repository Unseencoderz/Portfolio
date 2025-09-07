import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

/**
 * CustomCursor.tsx
 * A "next-level" creative custom cursor for React + Tailwind + Framer Motion.
 * Features:
 * - Smooth springs for core + follower
 * - Velocity-driven rotation & color shifts
 * - Magnetic attraction to interactive elements
 * - Particle burst on click (pooled for perf)
 * - Context-aware cursor states (pointer, text, media, grab)
 * - Respects prefers-reduced-motion & touch devices
 *
 * Usage: import and place <CustomCursor /> near the root of your app.
 * Dependencies: framer-motion, tailwindcss
 */

const PARTICLE_POOL = 50; // Define particle pool size

type Particle = {
  id: number;
  x: number;
  y: number;
  life: number; // 0..1
  vx: number;
  vy: number;
};

const CustomCursor: React.FC = () => {
  // Motion values for position
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Springs
  const springCfg = { damping: 28, stiffness: 220, mass: 0.6 };
  const cursorX = useSpring(mouseX, springCfg);
  const cursorY = useSpring(mouseY, springCfg);

  const followerX = useSpring(mouseX, { damping: 50, stiffness: 120, mass: 1.2 });
  const followerY = useSpring(mouseY, { damping: 50, stiffness: 120, mass: 1.2 });

  // internal refs
  const lastPos = useRef({ x: 0, y: 0, t: Date.now() });
  const velocity = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const mounted = useRef(false);

  // Visibility & state
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<"default" | "pointer" | "text" | "media" | "grab" | "grabbing">("default");

  // Magnetic target
  const magnetRef = useRef<{
    active: boolean;
    cx: number;
    cy: number;
    el?: HTMLElement | null;
  }>({ active: false, cx: 0, cy: 0, el: null });

  // Cache interactive elements to avoid querying the DOM on every mouse move
  const interactiveSelectors = "a, button, [role=button], .cursor-magnet, .cursor-pointer, input, textarea";
  const interactiveNodesRef = useRef<HTMLElement[]>([]);
  const lastMagnetScanRef = useRef(0);
  const MAGNET_SCAN_INTERVAL_MS = 80; // throttle magnet detection work

  const refreshInteractiveNodes = useCallback(() => {
    interactiveNodesRef.current = Array.from(
      document.querySelectorAll(interactiveSelectors)
    ) as HTMLElement[];
  }, [interactiveSelectors]);

  // Particles
  const particlesRef = useRef<Particle[]>([]);
  const particleIdRef = useRef(1);
  const [, setTick] = useState(0); // force re-render for particles

  // Reduced motion / touch check
  const prefersReducedMotion = typeof window !== "undefined" && 
    window.matchMedia && 
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = typeof window !== "undefined" && 
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  // compute cursor velocity periodically
  const computeVelocity = useCallback((x: number, y: number) => {
    const now = Date.now();
    const dt = Math.max(1, now - lastPos.current.t);
    const dx = x - lastPos.current.x;
    const dy = y - lastPos.current.y;
    velocity.current.x = dx / dt;
    velocity.current.y = dy / dt;
    lastPos.current = { x, y, t: now };
  }, []);

  // Add initial cursor position detection
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;
    
    const handleInitialMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      document.removeEventListener("mousemove", handleInitialMove);
    };
    
    document.addEventListener("mousemove", handleInitialMove, { passive: true });
    
    return () => {
      document.removeEventListener("mousemove", handleInitialMove);
    };
  }, [mouseX, mouseY, prefersReducedMotion, isTouch]);
  const triggerBurst = useCallback((x: number, y: number, count = 10) => {
    if (prefersReducedMotion || isTouch) return;
    const pool = particlesRef.current;
    for (let i = 0; i < count; i++) {
      const p = pool.find((pp) => pp.life <= 0);
      if (!p) break;
      p.life = 0.9 + Math.random() * 0.4;
      p.x = x;
      p.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 0.8;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed * -0.7 - Math.random() * 0.5;
    }
    setTick((t) => t + 1);
    // lazily start loop only if not already running
    if (!raf.current) {
      const step = () => {
        let needsRender = false;
        const dt = 1 / 60;
        for (const p of particlesRef.current) {
          if (p.life > 0) {
            p.x += p.vx * dt * 800;
            p.y += p.vy * dt * 800;
            p.vy += 900 * dt;
            p.life -= dt * 1.6;
            needsRender = true;
          }
        }
        if (needsRender) {
          setTick((t) => t + 1);
          raf.current = requestAnimationFrame(step);
        } else {
          if (raf.current) cancelAnimationFrame(raf.current);
          raf.current = null;
        }
      };
      raf.current = requestAnimationFrame(step);
    }
  }, [prefersReducedMotion, isTouch]);

  // handle mouse movement
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return; // don't run on touch or reduced motion

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseX.set(x);
      mouseY.set(y);
      setVisible(true);
      computeVelocity(x, y);

      // Throttled magnet detection to reduce layout thrash
      const now = Date.now();
      if (now - lastMagnetScanRef.current >= MAGNET_SCAN_INTERVAL_MS) {
        lastMagnetScanRef.current = now;
        let found: HTMLElement | null = null;
        let minDist = 99999;
        const magnetThreshold = 100; // px
        const nodes = interactiveNodesRef.current;
        for (const n of nodes) {
          const rect = n.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(cx - x, cy - y);
          if (dist < minDist && dist < magnetThreshold) {
            minDist = dist;
            found = n;
            magnetRef.current.cx = cx;
            magnetRef.current.cy = cy;
          }
        }

        if (found) {
          magnetRef.current.active = true;
          magnetRef.current.el = found;
          setState((prev) => (prev === "text" ? prev : "pointer"));
        } else {
          magnetRef.current.active = false;
          magnetRef.current.el = null;
        }
      }
    };

    const onLeave = () => setVisible(false);

    const onDown = (e: MouseEvent) => {
      setState("grabbing");
      triggerBurst(e.clientX, e.clientY);
    };

    const onUp = () => setState((prev) => (prev === "grabbing" ? "grab" : prev));

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY, computeVelocity, prefersReducedMotion, isTouch, triggerBurst]);

  // Update cursor state for text/media detection
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;

    // keep interactive cache reasonably fresh during hover flows
    refreshInteractiveNodes();

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("input, textarea, [contenteditable='true']")) {
        setState("text");
      } else if (target.closest("img, video, canvas")) {
        setState("media");
      } else if (target.closest("[draggable='true'], .draggable")) {
        setState("grab");
      } else if (target.closest("a, button, [role=button], .cursor-pointer")) {
        setState("pointer");
      } else {
        setState("default");
      }
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    return () => document.removeEventListener("mouseover", onOver);
  }, [prefersReducedMotion, isTouch, refreshInteractiveNodes]);

  // Observe DOM changes to refresh interactive element cache
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;
    refreshInteractiveNodes();

    const observer = new MutationObserver(() => {
      refreshInteractiveNodes();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const onResize = () => refreshInteractiveNodes();
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion, isTouch, refreshInteractiveNodes]);

  // Particle system (simple pooled) + rAF loop for anim
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;

    // init pool
    particlesRef.current = new Array(PARTICLE_POOL).fill(null).map((_, i) => ({ 
      id: i + 1, 
      x: -1000, 
      y: -1000, 
      life: 0, 
      vx: 0, 
      vy: 0 
    }));

    const step = () => {
      // update particles
      let needsRender = false;
      const dt = 1 / 60;
      for (const p of particlesRef.current) {
        if (p.life > 0) {
          p.x += p.vx * dt * 800;
          p.y += p.vy * dt * 800;
          p.vy += 900 * dt; // gravity
          p.life -= dt * 1.6; // fade faster
          needsRender = true;
        }
      }

      if (needsRender) {
        setTick((t) => t + 1);
        raf.current = requestAnimationFrame(step);
      } else {
        if (raf.current) cancelAnimationFrame(raf.current);
        raf.current = null;
      }
    };

    mounted.current = true;

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      mounted.current = false;
    };
  }, [prefersReducedMotion, isTouch]);

  // on click from keyboard accessible controls
  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        // spawn near center
        const x = lastPos.current.x || window.innerWidth / 2;
        const y = lastPos.current.y || window.innerHeight / 2;
        triggerBurst(x, y, 8);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [prefersReducedMotion, isTouch, triggerBurst]);

  // derived transforms for rotation, color shift
  const rotRaw = useTransform([cursorX, cursorY], () => {
    const v = Math.hypot(velocity.current.x, velocity.current.y);
    return Math.min(45, v * 500);
  });
  const rot = useSpring(rotRaw, { stiffness: 320, damping: 30 });

  const hue = useTransform([cursorX], () => {
    // subtle hue shift based on X position
    const x = cursorX.get();
    return Math.round((x / (window.innerWidth || 1)) * 360);
  });

  // Create stroke color based on hue
  const strokeColor = useTransform(hue, (h) => `hsl(${h},80%,70%)`);

  // render helpers
  const cursorScale = state === "pointer" ? 1.6 : 
                     state === "media" ? 2.2 : 
                     state === "text" ? 1.1 : 
                     state === "grab" || state === "grabbing" ? 1.3 : 1;
  const followerScale = state === "pointer" ? 1.9 : 1.1;

  if (prefersReducedMotion || isTouch) return null;

  return (
    <>
      {/* Follower soft glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9996]"
        style={{ x: followerX, y: followerY, translateX: '-50%', translateY: '-50%' }}
        aria-hidden
      >
        <motion.div
          style={{ scale: followerScale }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
          className="w-14 h-14 rounded-full blur-xl bg-gradient-to-br from-white/8 to-white/4 shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
        />
      </motion.div>

      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen"
        style={{ 
          x: cursorX, 
          y: cursorY, 
          translateX: '-50%', 
          translateY: '-50%',
          opacity: visible ? 1 : 0
        }}
        aria-hidden
      >
        <motion.div
          style={{ rotate: rot }}
          className="relative flex items-center justify-center"
        >
          {/* geometric SVG core that subtly rotates */}
          <motion.svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            className="-translate-x-1/2 -translate-y-1/2"
            style={{ scale: cursorScale, rotate: rot }}
          >
            <defs>
              <radialGradient id="g1" cx="50%" cy="40%">
                <stop offset="0%" stopColor="white" stopOpacity={0.95} />
                <stop offset="60%" stopColor="rgba(255,255,255,0.25)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <circle cx="24" cy="24" r="10" fill="url(#g1)" />
            <g transform="translate(24 24)">
              <motion.path
                d="M0 -14 L6 -4 L-6 -4 Z"
                animate={{ rotate: [0, 45, 0] }}
                transition={{ repeat: Infinity, repeatType: "loop", duration: 2.8, ease: "easeInOut" }}
                style={{ transformOrigin: "center" }}
                fill="rgba(255,255,255,0.85)"
              />
            </g>
            {/* subtle stroke ring whose hue shifts by X */}
            <motion.circle
              cx="24"
              cy="24"
              r="18"
              fill="none"
              strokeWidth={1.5}
              style={{ stroke: strokeColor, opacity: 0.9 }}
            />
          </motion.svg>

          {/* small center dot for focus */}
          <div className="absolute w-1.5 h-1.5 rounded-full bg-white/95 -translate-x-1/2 -translate-y-1/2" />

          {/* magnet offset indicator */}
          <motion.div
            style={{
              x: magnetRef.current.active ? (magnetRef.current.cx - cursorX.get()) * 0.25 : 0,
              y: magnetRef.current.active ? (magnetRef.current.cy - cursorY.get()) * 0.25 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 pointer-events-none"
          />
        </motion.div>
      </motion.div>

      {/* Particles (DOM pooled) */}
      <div aria-hidden className="pointer-events-none">
        {particlesRef.current.map((p) => {
          if (p.life <= 0) return null;
          const alpha = Math.max(0, Math.min(1, p.life));
          const size = Math.max(1, Math.round(6 * alpha));
          return (
            <div
              key={p.id}
              style={{
                position: "fixed",
                left: p.x - size / 2,
                top: p.y - size / 2,
                width: size,
                height: size,
                borderRadius: 9999,
                background: `linear-gradient(135deg, rgba(255,255,255,${alpha}) 0%, rgba(96,165,250,${alpha * 0.85}) 100%)`,
                boxShadow: `0 0 ${8 * alpha}px rgba(96,165,250,${alpha * 0.6})`,
                transform: `translate3d(0,0,0)`,
                zIndex: 9997,
                pointerEvents: "none",
                transition: "transform 120ms linear",
                mixBlendMode: "screen",
              }}
            />
          );
        })}
      </div>

      {/* Helpful dev-only hint for screen readers: keep invisible but present */}
      <span className="sr-only" aria-hidden>
        Custom cursor active
      </span>
    </>
  );
};

export default CustomCursor;