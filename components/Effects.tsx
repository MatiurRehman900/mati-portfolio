"use client";

import { useEffect, useRef } from "react";

export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".rv, .jobs").forEach((el) => io.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max ? window.scrollY / max : 0})`;
    };
    const onMove = (e: MouseEvent) => {
      if (!glow.current) return;
      glow.current.style.left = `${e.clientX}px`;
      glow.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div id="bar" ref={bar} />
      <div id="glow" ref={glow} />
    </>
  );
}
