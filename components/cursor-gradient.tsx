"use client";

import { useEffect } from "react";

export default function CursorGradient() {
  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);

      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", updateCursor);

    return () => {
      window.removeEventListener("mousemove", updateCursor);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Cursor spotlight */}
      <div className="cursor-glow absolute inset-0" />

      {/* Floating gradient orbs */}
      <div className="gradient-orb orb-purple" />
      <div className="gradient-orb orb-blue" />
      <div className="gradient-orb orb-pink" />
      <div className="gradient-orb orb-cyan" />
      <div className="gradient-orb orb-orange" />
    </div>
  );
}
