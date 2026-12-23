"use client";

import { useEffect, useState } from "react";

const words = ["web products", "booking engines", "B2B platforms", "strong teams"];

export default function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setOut(true);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setOut(false);
      }, 320);
    }, 2600);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  return <span id="word" className={out ? "out" : ""}>{words[index]}</span>;
}
