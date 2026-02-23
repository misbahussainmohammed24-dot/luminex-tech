"use client";

import { useEffect } from "react";
import Contact from "../components/Contact";

export default function ContactPage() {

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((el) => observer.observe(el));
  }, []);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="contact-page">

      {/* ================= HERO ================= */}
      <section className="contact-hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/contact-hero.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content fade-up">
          <h1 className="text-reveal">Executive Leadership</h1>
          <p className="text-reveal delay-1">
            Structured governance. Architectural clarity.
            Sustainable digital infrastructure.
          </p>

          <button onClick={scrollToForm} className="primary-btn">
            Connect With Leadership
          </button>
        </div>
      </section>


      {/* ================= FOUNDER ================= */}
      <section className="leadership-section fade-up">

        <div className="leadership-container">

          <div className="leadership-header">
            <span className="section-label">FOUNDER</span>
            <h2 className="text-reveal">Mohammed Misba Hussain</h2>
            <p className="designation">
              Founder & Chief Systems Architect – Luminex Tech
            </p>
          </div>

          <div className="leadership-content">

            <p>
              Mohammed Misba Hussain established Luminex Tech with a deliberate
              strategic intention: to eliminate fragmented digital execution and
              replace it with intelligently engineered performance ecosystems.
              From the beginning, the objective was not to build isolated websites
              or automation scripts, but to construct measurable digital
              infrastructures capable of supporting long-term commercial expansion.
            </p>

            <p>
              His leadership philosophy is rooted in structural thinking.
              Every digital system must function as an integrated architecture
              where user experience, technical performance, analytics intelligence,
              AI automation, and revenue strategy operate in alignment.
              Projects are evaluated not by visual appeal alone, but by measurable
              impact conversion efficiency, infrastructure resilience,
              scalability capacity, and long-term return on investment.
            </p>

            <p>
              Rather than following trends, he focuses on building durable systems.
              Technologies evolve, platforms change, but structural engineering
              principles remain constant. This disciplined approach ensures that
              client ecosystems are future-ready rather than trend-dependent.
            </p>

            <p>
              He actively oversees architectural planning, performance engineering
              frameworks, AI integration strategies, and digital growth system
              design. Every engagement benefits from executive level oversight,
              ensuring alignment with commercial objectives rather than technical
              experimentation.
            </p>

            <p>
              Under his guidance, Luminex Tech operates with three
              non-negotiable principles:
            </p>

            <ul className="arrow-list">
              <li>Architecture before marketing</li>
              <li>Performance before aesthetics</li>
              <li>Sustainability before rapid expansion</li>
            </ul>

            <p>
              This long-term orientation positions the company not as a vendor,
              but as a strategic infrastructure partner.
            </p>

          </div>

        </div>

      </section>


      {/* ================= DIRECTOR ================= */}
      <section className="leadership-section fade-up">

        <div className="leadership-container">

          <div className="leadership-header">
            <span className="section-label">DIRECTOR</span>
            <h2 className="text-reveal">Mohammad Maqsood Hussain</h2>
            <p className="designation">
              Director – Governance, Risk & Strategic Operations
            </p>
          </div>

          <div className="leadership-content">

            <p>
              Mohammad Maqsood Hussain provides governance integrity and
              operational discipline to Luminex Tech’s growth trajectory.
              While innovation drives technological advancement, governance
              ensures structural stability. His role is to maintain balance
              between ambitious expansion and sustainable execution.
            </p>

            <p>
              He oversees financial prudence, risk evaluation frameworks,
              operational controls, and strategic oversight across engagements.
              Every expansion initiative is evaluated through structured
              accountability metrics, ensuring innovation does not compromise
              long-term stability.
            </p>

            <p>
              His leadership reinforces enterprise credibility by embedding
              disciplined operational standards into company processes 
              from contractual clarity to cost transparency,
              from risk mitigation to regulatory awareness.
            </p>

            <p>
              Under his supervision, Luminex Tech maintains:
            </p>

            <ul className="arrow-list">
              <li>Documented execution processes</li>
              <li>Structured project governance models</li>
              <li>Financial discipline frameworks</li>
              <li>Cross-market operational oversight</li>
              <li>Defined escalation and accountability systems</li>
            </ul>

            <p>
              His involvement ensures that technological ambition is
              consistently supported by operational maturity.
            </p>

          </div>

        </div>

      </section>


      {/* ================= SHARED PHILOSOPHY ================= */}
      <section className="statement-block fade-up">
        <h3 className="text-reveal">
          Innovation + Governance  
          Architecture + Accountability  
          Vision + Discipline
        </h3>

        <p>
          Luminex Tech operates under a dual-leadership model designed to
          prevent common failures in digital firms where rapid growth
          compromises system stability or where technical ambition lacks
          commercial alignment.
        </p>
      </section>


      {/* ================= GLOBAL POSITIONING ================= */}
      <section className="global-section fade-up">
        <h3>Global Positioning</h3>

        <p>
          With operational presence spanning Georgia and the United States,
          Luminex Tech approaches digital systems with international awareness
          and cross market adaptability. Leadership remains actively involved
          in ensuring standards align with global expectations for performance,
          security, governance, and scalability.
        </p>

        <p>
          Rather than pursuing aggressive expansion without structure,
          the company follows a measured growth trajectory guided by
          sustainable operational capacity, technical excellence benchmarks,
          risk-managed planning, and long-term brand authority building.
        </p>
      </section>


      {/* ================= EXECUTIVE COMMITMENT CARD ================= */}
      <section className="commitment-card fade-up">
        <div className="commitment-inner">
          <h3>
            “Technology should not create complexity.
            It should create clarity, efficiency, and measurable growth.”
          </h3>
        </div>
      </section>


      {/* ================= CONTACT FORM ================= */}
      <div id="contact-form">
        <Contact />
      </div>

    </div>
  );
}