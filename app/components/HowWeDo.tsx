"use client";

import { useEffect, useRef, useState } from "react";

/* ================= SCROLL REVEAL HELPER ================= */
function useRevealOnScroll() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/* ================= MAIN COMPONENT ================= */
export default function HowWeDo() {
  const steps = [
    {
      no: "01",
      title: "Deep Discovery & Strategy",
      text: `We begin by understanding your business at a fundamental level your market position, competitive landscape, customer psychology, and growth objectives. This isn't a questionnaire; it's a strategic consultation that uncovers opportunities others overlook. We analyze your industry dynamics, study your target audience's behavior, and identify the precise technological interventions that will deliver measurable impact.`,
    },
    {
      no: "02",
      title: "Precision Planning & Architecture",
      text: `With insights in hand, we architect solutions that align perfectly with your business model. We map user journeys, design conversion funnels, plan technical infrastructure, and establish success metrics. Every decision is documented, every feature is justified by business value. You receive detailed blueprints and project timelines that demonstrate our commitment to transparency and strategic thinking.`,
    },
    {
      no: "03",
      title: "Meticulous Development",
      text: `Our development process is where strategy becomes reality. We build with modern technologies, write clean and maintainable code, and implement industry leading practices for security and performance. Throughout development, you receive regular updates and have full visibility into progress. We don't believe in surprises you're part of the process every step of the way.`,
    },
    {
      no: "04",
      title: "Rigorous Testing & Refinement",
      text: `Before launch, your solution undergoes comprehensive testing across devices, browsers, and usage scenarios. We stress-test performance, validate security protocols, verify integrations, and refine user experience based on real world testing data. We catch issues before your customers ever encounter them, ensuring a flawless launch that reflects well on your brand.`,
    },
    {
      no: "05",
      title: "Launch & Continuous Partnership",
      text: `Launch day is just the beginning of our relationship. We monitor performance metrics, provide technical support, and remain available to optimize and enhance your solution as your business evolves. Technology changes rapidly, and we ensure your digital assets remain competitive, secure, and perfectly aligned with your growing ambitions.`,
    },
  ];

  return (
    <section
      style={{
        background: "#050b14",
        padding: "120px 20px",
        color: "#eaf2ff",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* ================= HEADER ================= */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <p style={{ letterSpacing: "3px", opacity: 0.7 }}>
            OUR PROCESS
          </p>

          <h2 style={{ fontSize: "3rem", margin: "16px 0" }}>
            How We Do It
          </h2>

          <p
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.7,
              opacity: 0.75,
            }}
          >
            Excellence is not accidental. It's the result of a disciplined,
            proven methodology that puts your business objectives at the center
            of everything we create.
          </p>
        </div>

        {/* ================= STEPS ================= */}
        <div style={{ display: "flex", flexDirection: "column", gap: "70px" }}>
          {steps.map((step) => {
            const { ref, visible } = useRevealOnScroll();

            return (
              <div
                key={step.no}
                ref={ref}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: "30px",
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? "translateY(0)"
                    : "translateY(40px)",
                  transition: "all 0.8s ease-out",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    opacity: 0.15,
                    fontWeight: 700,
                  }}
                >
                  {step.no}
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: "1.6rem",
                      marginBottom: "12px",
                    }}
                  >
                    {step.title}
                  </h3>

                  <p style={{ lineHeight: 1.8, opacity: 0.8 }}>
                    {step.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
