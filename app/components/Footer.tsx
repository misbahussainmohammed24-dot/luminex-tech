"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#050b14",
        padding: "90px 20px 70px",
        color: "#b7c6e4",
        borderTop: "1px solid rgba(92,200,255,0.15)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* BRAND */}
        <h2
          style={{
            color: "#5cc8ff",
            letterSpacing: "2px",
            fontSize: "1.6rem",
            marginBottom: "14px",
            fontWeight: 700,
          }}
        >
          LUMINEX TECH
        </h2>

        <p
          style={{
            color: "#cfd7eb",
            marginBottom: "26px",
            fontSize: "0.95rem",
          }}
        >
          Premium Digital Solutions & AI Integration
        </p>

        {/* COPYRIGHT */}
        <p
          style={{
            opacity: 0.6,
            fontSize: "0.85rem",
            marginBottom: "20px",
          }}
        >
          © 2026 Luminex Tech. All rights reserved.
        </p>

        {/* CONTACT */}
        <p
          style={{
            fontSize: "0.9rem",
            opacity: 0.75,
            color: "#b7c6e4",
          }}
        >
          luminextech.misba@gmail.com &nbsp;|&nbsp; +995 599 371 856
          &nbsp;|&nbsp; +1 510 640 6741
        </p>
      </div>
    </footer>
  );
}
