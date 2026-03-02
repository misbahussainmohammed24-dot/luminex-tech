"use client";

import WhatWeDo from "./WhatWeDo";
import HowWeDo from "./HowWeDo";
import WhyChoose from "./WhyChoose";
import Footer from "./Footer";

export default function Hero() {

  const openWhatsApp = () => {
    const choice = window.confirm(
      "Click OK for Company WhatsApp\nClick Cancel for Director WhatsApp"
    );

    if (choice) {
      window.open("https://wa.me/995599371856", "_blank");
    } else {
      window.open("https://wa.me/15106406741", "_blank");
    }
  };

  return (
    <>
      <section className="hero">
        {/* Desktop Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-video"
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>
            Smart Digital & AI Solutions
            <br />
            <span>Built for Business Growth</span>
          </h1>

          <p>
            Luminex Tech is a premium technology partner delivering scalable,
            high-performance digital and AI solutions.
          </p>

          <div className="hero-buttons">
            <button
              onClick={() => window.location.href = "/contact"}
              className="cta-primary"
            >
              Get Started
            </button>

            <button
              onClick={openWhatsApp}
              className="cta-secondary"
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