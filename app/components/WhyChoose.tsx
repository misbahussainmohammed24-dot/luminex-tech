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
export default function WhyChoose() {
  const points = [
    {
      title: "We Think Like Business Owners, Not Just Developers",
      text: `Every line of code we write, every design decision we make, and every feature we implement is evaluated through a single lens: does this advance your business objectives? We don't fall in love with technology for its own sake. We deploy technology strategically to solve real business problems, capture market opportunities, and create competitive advantages that translate directly to your bottom line.`,
    },
    {
      title: "Uncompromising Quality Standards",
      text: `Premium businesses deserve premium solutions. We maintain quality standards that would satisfy Fortune 500 companies, regardless of your current size. Our code is documented, our designs are pixel perfect, our AI systems are thoroughly trained, and our deliverables are production ready from day one. We don't cut corners, rush timelines at the expense of quality, or deliver half finished solutions.`,
    },
    {
      title: "Partnership Beyond Project Delivery",
      text: `We're not transactional vendors who disappear after collecting payment. We view our clients as long term partners, and we structure our relationships accordingly. After launch, we're available for optimization, expansion, troubleshooting, and strategic guidance.`,
    },
    {
      title: "Results Driven, Metrics Focused Approach",
      text: `Beautiful designs and sophisticated technology are meaningless if they don't deliver business results. We establish clear success metrics before beginning any project and track them relentlessly to ensure measurable returns.`,
    },
    {
      title: "Global Standards, Personal Attention",
      text: `You receive the quality and sophistication of international agencies with the responsiveness and dedication of a boutique partner. You're never just a project ID you're a valued partner whose success contributes directly to our reputation.`,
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
            OUR COMMITMENT
          </p>

          <h2 style={{ fontSize: "3rem", margin: "16px 0" }}>
            Why Choose Luminex Tech
          </h2>

          <p
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.7,
              opacity: 0.75,
            }}
          >
            We're not just another development agency. We're strategic partners
            invested in your long term success.
          </p>
        </div>

        {/* ================= CONTENT ================= */}
        <div style={{ display: "flex", flexDirection: "column", gap: "50px" }}>
          {points.map((p, i) => {
            const { ref, visible } = useRevealOnScroll();

            return (
              <div
                key={i}
                ref={ref}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? "translateY(0)"
                    : "translateY(40px)",
                  transition: "all 0.8s ease-out",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "10px",
                  }}
                >
                  {p.title}
                </h3>

                <p style={{ lineHeight: 1.8, opacity: 0.8 }}>
                  {p.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
