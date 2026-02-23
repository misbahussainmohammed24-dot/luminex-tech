"use client";

import WhatWeDo from "./WhatWeDo";
import HowWeDo from "./HowWeDo";
import WhyChoose from "./WhyChoose";
import Footer from "./Footer";

export default function Hero() {

  const openWhatsApp = () => {
    // Company number first, director second
    const choice = window.confirm(
      "Click OK for Company WhatsApp\nClick Cancel for Director WhatsApp"
    );

    if (choice) {
      window.open("https://wa.me/995599371856", "_blank"); // company
    } else {
      window.open("https://wa.me/15106406741", "_blank"); // director
    }
  };

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#050b14",
        }}
      >
        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(5,11,20,.85), rgba(5,11,20,.75))",
          }}
        />

        {/* CONTENT */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "0 20px",
            color: "#eaf2ff",
          }}
        >
          <h1 style={{ fontSize: "clamp(3rem,6vw,4.5rem)", fontWeight: 800 }}>
            Smart Digital & AI Solutions
            <br />
            <span style={{ color: "#5cc8ff" }}>Built for Business Growth</span>
          </h1>

          <p style={{ maxWidth: 900, margin: "20px 0", opacity: 0.85 }}>
            Luminex Tech is a premium technology partner delivering scalable,
            high-performance digital and AI solutions.
          </p>

          {/* CTA */}
          <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
            <button
              onClick={() => window.location.href = "/contact"}
              style={ctaPrimary}
            >
              Get Started
            </button>

            <button
              onClick={openWhatsApp}
              style={ctaSecondary}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <WhatWeDo />
      <HowWeDo />
      <WhyChoose />
      <Footer />
    </>
  );
}

/* CTA STYLES */
const ctaPrimary: React.CSSProperties = {
  padding: "18px 48px",
  fontSize: "1.1rem",
  borderRadius: "14px",
  background: "#5cc8ff",
  color: "#050b14",
  fontWeight: 800,
  cursor: "pointer",
  transition: "all .3s ease",
  boxShadow: "0 0 40px rgba(92,200,255,.4)",
};

const ctaSecondary: React.CSSProperties = {
  padding: "18px 48px",
  fontSize: "1.1rem",
  borderRadius: "14px",
  background: "transparent",
  color: "#5cc8ff",
  fontWeight: 700,
  border: "2px solid #5cc8ff",
  cursor: "pointer",
  transition: "all .3s ease",
};