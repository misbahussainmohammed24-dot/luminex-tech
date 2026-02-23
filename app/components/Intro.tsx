"use client";

import { useEffect } from "react";

const directions = [
  { x: 0, y: -120 }, // top
  { x: 120, y: 0 },  // right
  { x: 0, y: 120 },  // bottom
  { x: -120, y: 0 }  // left
];

export default function Intro({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  const text = "LUMINEX TECH";

  return (
    <section
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#050b14",
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      {/* BACKGROUND VIDEO */}
      <video
        className="video-bg"
        src="/intro.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="video-overlay" />

      {/* TEXT */}
      <div
        style={{
          display: "flex",
          gap: "14px",
          fontSize: "clamp(32px, 6vw, 72px)",
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: "#4cc9ff",
        }}
      >
        {text.split("").map((char, i) => {
          const dir = directions[i % 4];
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                transform: `translate(${dir.x}vw, ${dir.y}vh)`,
                opacity: 0,
                animation: `moveIn 2.6s ease forwards`,
                animationDelay: `${i * 0.12}s`,
              }}
            >
              {char}
            </span>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes moveIn {
          to {
            transform: translate(0, 0);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
