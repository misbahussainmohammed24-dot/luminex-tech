"use client";

import { useEffect } from "react";

export default function GrowthPage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="growth-page">

      {/* ================= HERO ================= */}

      <section className="growth-hero">

        <video autoPlay muted loop playsInline className="growth-video">
          <source src="/growth.mp4" type="video/mp4" />
        </video>

        <div className="growth-overlay"></div>

        <div className="growth-hero-content reveal">
          <span className="growth-label">GROWTH ARCHITECTURE</span>

          <h1>
            Performance Engineered <br />
            For Sustainable Expansion
          </h1>

          <p>
            We transform digital infrastructure into measurable growth systems
            engineered for speed, visibility, conversion, and long-term scalability.
          </p>

          <a href="/contact" className="growth-btn">
            Engineer Structured Growth
          </a>
        </div>

        <div className="growth-bottom-fade"></div>
      </section>

      {/* ================= BIG PARAGRAPH SECTION ================= */}

      <section className="growth-section reveal">
        <div className="growth-container">

          <h2>Growth Without Architecture Is Volatility</h2>

          <p>
            Growth is often mistaken for increased activity. More campaigns, more advertising, more traffic, more exposure.
            But activity without infrastructure creates instability. Many businesses attempt to scale before strengthening
            the systems that support expansion. They increase marketing budgets without eliminating conversion friction.
            They pursue traffic without optimizing behavioral flow. They amplify visibility without reinforcing performance stability.
            The result is predictable revenue spikes followed by stagnation, rising acquisition costs, operational pressure,
            and eventual performance ceilings.
          </p>

          <p>
            Digital systems that appear “functional” frequently hide structural inefficiencies.
            A slight delay in load time, a misplaced call-to-action, incomplete analytics segmentation,
            fragile SEO architecture, or unclear user pathways may not seem catastrophic in isolation.
            But compounded over months, these inefficiencies translate into measurable financial leakage.
            Optimization removes those hidden constraints and replaces volatility with engineered control.
          </p>

        </div>
      </section>

      {/* ================= DOMINANCE CARDS ================= */}

      <section className="growth-section reveal">
        <div className="growth-container">

          <h2>What Growth Architecture Delivers</h2>

          <div className="growth-cards">

            <div className="growth-card">
              <h3>Performance Engineering</h3>
              <p>
                We optimize load performance, refine backend infrastructure, implement intelligent caching,
                and reinforce system stability so that growth never compromises speed or reliability.
                Your platform becomes resilient under pressure rather than fragile under scale.
              </p>
            </div>

            <div className="growth-card">
              <h3>Conversion Architecture</h3>
              <p>
                Strategic friction removal, psychological trust layering, behavioral flow correction,
                and precision CTA positioning increase revenue efficiency without increasing traffic.
                Optimization multiplies existing demand instead of chasing new exposure.
              </p>
            </div>

            <div className="growth-card">
              <h3>Search & Structural Authority</h3>
              <p>
                We engineer search ready architecture through structured hierarchy, semantic clarity,
                metadata intelligence, and crawl optimization building sustainable organic dominance
                rather than temporary ranking spikes.
              </p>
            </div>

            <div className="growth-card">
              <h3>Behavioral Intelligence</h3>
              <p>
                Advanced analytics frameworks transform user behavior into strategic insight.
                Scroll depth, drop off points, engagement patterns, and conversion triggers become
                measurable decision variables not assumptions.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= ECONOMIC MODEL SECTION ================= */}

      <section className="growth-section reveal">
        <div className="growth-container">

          <h2>The Economics of Optimization</h2>

          <p>
            Consider the financial implications of structural efficiency. If a platform receives 100,000 monthly visitors
            and converts at 2%, revenue output reflects that ceiling. Increase conversion to 2.6% without increasing traffic,
            and the revenue delta becomes substantial. Optimization increases financial density output per unit of demand.
            Instead of increasing marketing spend to grow revenue, you increase system intelligence.
          </p>

          <p>
            This shift changes growth from effort driven to leverage driven. Marketing becomes multiplication rather than compensation.
            Campaigns perform better. Acquisition costs decrease. Customer lifetime value improves.
            Infrastructure becomes a revenue engine instead of a marketing accessory.
          </p>

        </div>
      </section>

      {/* ================= COMPETITIVE EDGE ================= */}

      <section className="growth-section reveal">
        <div className="growth-container">

          <h2>Competitive Separation Through Structural Advantage</h2>

          <p>
            Most competitors focus on visibility. Few focus on architecture. When your system loads faster,
            converts more efficiently, ranks sustainably, captures deeper analytics, and scales without degradation,
            competitive asymmetry forms naturally. Over time, competitors must overspend to achieve outcomes
            your infrastructure produces organically.
          </p>

          <p>
            Structural advantage compounds. Small efficiency differences widen over months and years.
            Optimization does not create short-term spikes, it creates long-term dominance.
          </p>

        </div>
      </section>

      {/* ================= INVESTOR SECTION ================= */}

      <section className="growth-section growth-highlight reveal">
        <div className="growth-container">

          <h2>Engineered for Predictable Scale</h2>

          <p>
            Investors value predictability. Predictable conversion patterns. Predictable acquisition costs.
            Predictable performance under pressure. Optimization reduces volatility and strengthens operational resilience.
            It transforms digital infrastructure into a scalable asset rather than a maintenance liability.
          </p>

          <p>
            We do not chase growth. We engineer the systems that sustain it.
          </p>

        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="growth-footer">
        <div className="growth-footer-logo">LUMINEX TECH</div>

        <div className="growth-footer-tagline">
          Enterprise Digital Architecture & AI Integration
        </div>

        <div className="growth-footer-divider"></div>

        <div className="growth-footer-copy">
          © 2026 Luminex Tech. All rights reserved.
        </div>

        <div className="growth-footer-contact">
          luminextech.misba@gmail.com
          <span>|</span>
          +995 599 371 856
          <span>|</span>
          +1 510 640 6741
        </div>
      </footer>

    </div>
  );
}