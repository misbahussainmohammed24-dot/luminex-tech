"use client";

import Link from "next/link";

const services = [
  {
    title: "High Performance Websites",
    description:
      "Conversion focused, lightning fast websites engineered for trust, scalability, and business growth.",
    icon: "⚡",
    href: "/services/website"
  },
  {
    title: "AI Automation & Intelligence",
    description:
      "Custom AI systems that automate workflows, reduce costs, and unlock smarter decision making.",
    icon: "🤖",
    href: "/services/ai",
  },
  {
    title: "Growth & Optimization",
    description:
      "Performance optimization, SEO-ready architecture, analytics, and long-term scaling strategies.",
    icon: "📈",
    href: "/services/growth",
  },
];

export default function WhatWeDo() {
  return (
    <section className="whatwedo-section">
      <h2 className="whatwedo-title">What We Do</h2>
      <p className="whatwedo-subtitle">
        We build intelligent digital systems designed to scale businesses with
        confidence, performance, and precision.
      </p>

      <div className="whatwedo-grid">
        {services.map((service, index) => (
          <Link href={service.href} key={index} className="whatwedo-card">
            <span className="card-hitarea">
              <div className="card-content">
                <div className="card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}