"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExit(true), 3000);
    const removeTimer = setTimeout(() => setVisible(false), 4000);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-9999 flex items-center justify-center bg-background transition-opacity duration-500 ${
        exit ? "opacity-0" : "opacity-100"
      }`}
    >
      <svg
        viewBox="0 0 400 130"
        className="w-64 sm:w-96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text x="50%" y="95" textAnchor="middle" className="preloader-logo">
          leg
        </text>
      </svg>

      <style jsx>{`
        .preloader-logo {
          font-family: Arial, sans-serif;
          font-size: 100px;
          font-weight: 800;
          letter-spacing: -5px;
          stroke: currentColor;
          stroke-width: 1.5px;
          fill: transparent;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw 2.5s ease forwards;
        }

        @keyframes draw {
          0% {
            stroke-dashoffset: 1000;
            fill: transparent;
          }

          65% {
            stroke-dashoffset: 0;
            fill: transparent;
          }

          100% {
            stroke-dashoffset: 0;
            fill: currentColor;
          }
        }
      `}</style>
    </div>
  );
}
