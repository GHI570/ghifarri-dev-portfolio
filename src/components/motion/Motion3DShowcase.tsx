"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function Hero3DOrbital() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, rgba(248, 250, 252, 0.16), transparent 65%)`;

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px - 0.5);
    rawY.set(py - 0.5);
    spotX.set(px * 100);
    spotY.set(py * 100);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
    spotX.set(50);
    spotY.set(50);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full min-h-[260px] w-full sm:min-h-[380px] lg:min-h-[420px]"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative h-full w-full overflow-hidden rounded-3xl bg-primary will-change-transform"
      >
        <Image
          src="/images/3d/hero-3d-orbital.jpg"
          alt="3D orbital sculpture of modular white blocks, frosted glass slab, and warm amber ring on deep navy"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover"
        />
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheen }}
            className="pointer-events-none absolute inset-0"
          />
        )}
      </motion.div>
    </div>
  );
}

export function Services3DPipeline() {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1, 1.03]);
  const y = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <div
      ref={wrapperRef}
      className="relative h-[168px] w-full overflow-hidden rounded-2xl bg-primary"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, scale, y, transformStyle: "preserve-3d" }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src="/images/3d/services-3d-pipeline.jpg"
          alt="3D isometric engineering pipeline of ascending frosted-glass blocks linked by an amber rail"
          fill
          sizes="(max-width: 1024px) 100vw, 392px"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

export function About3DPrism() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);

  const springX = useSpring(offsetX, { stiffness: 160, damping: 20 });
  const springY = useSpring(offsetY, { stiffness: 160, damping: 20 });
  const rotateY = useTransform(springX, [-10, 10], [-4, 4]);
  const rotateX = useTransform(springY, [-8, 8], [3, -3]);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    offsetX.set(nx * 20);
    offsetY.set(ny * 14);
  }

  function handlePointerLeave() {
    offsetX.set(0);
    offsetY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[168px] w-full overflow-hidden rounded-2xl border border-border bg-bg"
      style={{ perspective: 900 }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: springX, y: springY, rotateX, rotateY, scale: 1.08 }
        }
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src="/images/3d/about-3d-prism.jpg"
          alt="3D geometric obsidian and navy prism balanced with white spheres and a warm amber ring"
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
