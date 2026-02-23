"use client";

import { useEffect } from "react";

export default function AIAutomationPage() {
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
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="website-page">

      {/* ================= HERO ================= */}

      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/ai.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-inner reveal">
          <span className="hero-label">AI SOLUTIONS</span>

          <h1>
            Intelligent Automation That <br />
            Transforms Operations
          </h1>

          <p>
            Harness the power of artificial intelligence to handle customer
            interactions, streamline communications, and scale your operations
            without proportionally scaling your costs.
          </p>

          <a href="/contact" className="hero-button">
            Explore AI Solutions
          </a>
        </div>
      </section>

      {/* ================= TWO MASSIVE PREMIUM CARDS ================= */}

      <section className="section">
        <div className="container reveal">

          <div className="cards">

            {/* ================= CHAT AI CARD ================= */}

            <div className="card">
              <h2>AI Chat Assistant Solutions</h2>

              <p>
                Modern customers expect immediate responses, 24/7 availability,
                and personalized attention. Delivering this level of service
                through human staff alone is prohibitively expensive and
                operationally complex. Our AI Chat Assistant solutions solve
                this challenge elegantly.
              </p>

              <h3>What Our AI Chat Assistants Do</h3>
              <p>
                Our intelligent chat systems engage website visitors in natural,
                human-like conversations. They answer questions, qualify leads,
                schedule appointments, provide instant support, collect contact
                information, and escalate complex issues to your team.
              </p>

              <p>
                Unlike rigid chatbots, our AI assistants understand context,
                handle nuance, and maintain conversations that feel genuinely
                helpful rather than robotic.
              </p>

              <h3>Business Impact & ROI</h3>
              <p>
                A single AI assistant handles unlimited conversations, works
                24/7, responds instantly, and costs a fraction of hiring staff.
              </p>

              <p>
                Businesses see faster lead response times, increased qualification
                rates, reduced support costs, and higher satisfaction scores.
              </p>

              <h3>Real-World Applications</h3>
              <ul className="arrow-list">
                <li>E-Commerce product assistance & order tracking</li>
                <li>Lead qualification for service businesses</li>
                <li>Appointment scheduling & reminders</li>
                <li>Customer support deflection (40-60% reduction)</li>
                <li>After-hours coverage & weekend lead capture</li>
              </ul>

              <h3>Why Our Chat AI Stands Apart</h3>
              <p>
                We don’t deploy generic templates. We build custom assistants
                trained specifically on your business, products, services,
                and brand voice.
              </p>

              <p>
                From flow design to system integration to optimization,
                you receive a turnkey AI solution delivering measurable ROI.
              </p>
            </div>

            {/* ================= CALL AI CARD ================= */}

            <div className="card">
              <h2>AI Call Assistant Solutions</h2>

              <p>
                Phone calls remain a critical communication channel for many
                businesses. Our AI Call Assistants transform phone communications
                from an operational burden into a competitive advantage.
              </p>

              <h3>What Our AI Call Assistants Do</h3>
              <p>
                Our voice AI systems answer calls with human-like conversational
                ability. They understand speech, schedule appointments, qualify
                leads, route calls, and provide information instantly.
              </p>

              <p>
                Many callers don’t realize they’re speaking with AI — the
                experience feels natural and professional.
              </p>

              <h3>Business Impact & ROI</h3>
              <p>
                Every missed call is missed revenue. Our AI ensures every call
                is answered within two rings, handles unlimited concurrency,
                and operates nights and weekends.
              </p>

              <p>
                Businesses reduce staffing costs while improving customer
                satisfaction and eliminating hold times.
              </p>

              <h3>Real-World Applications</h3>
              <ul className="arrow-list">
                <li>Medical & Dental appointment management</li>
                <li>Professional services lead screening</li>
                <li>Restaurant reservations & inquiries</li>
                <li>E-Commerce order support</li>
                <li>Home services scheduling & emergency routing</li>
              </ul>

              <h3>Why Our Call AI Stands Apart</h3>
              <p>
                Voice AI must understand accents, tone, urgency, and background
                noise. We’ve mastered these challenges.
              </p>

              <p>
                Every system is customized to your brand voice, greeting script,
                CRM, and scheduling system for perfect brand representation.
              </p>
            </div>

          </div>

        </div>
      </section>

      
{/* ================= WHY AI AUTOMATION ================= */}

<section className="executive-section reveal">
  <div className="executive-wrapper">

    <div className="section-header">
      <div className="accent-line"></div>
      <h2 className="section-title">
        Why AI Automation Is Essential for Modern Businesses
      </h2>
    </div>

    <div className="editorial-content">

      <p>
        The competitive landscape has evolved beyond incremental digital improvement.
        Customers now expect immediate responsiveness, seamless interaction,
        personalized engagement, and uninterrupted service availability. Businesses
        that fail to meet these expectations experience declining trust, slower
        lead conversion, and operational inefficiencies that compound over time.
        AI automation addresses this structural gap by enabling consistent,
        scalable responsiveness without proportional increases in staffing.
      </p>

      <p>
        Traditional operational models rely heavily on human availability,
        which introduces variability in response time, capacity constraints,
        and rising overhead costs. Intelligent automation introduces
        structural resilience. AI systems operate continuously, handle
        simultaneous interactions, and execute predefined workflows with
        precision. This ensures that no inquiry is missed, no lead is delayed,
        and no opportunity is overlooked due to resource limitations.
      </p>

      <p>
        Beyond efficiency, AI automation enhances strategic allocation of
        human talent. When repetitive inquiries, scheduling tasks, and routine
        communications are handled intelligently, internal teams regain focus
        on higher-value activities — complex problem-solving, client strategy,
        negotiation, innovation, and relationship building. This redistribution
        of attention strengthens overall business performance and elevates
        service quality.
      </p>

      <p className="editorial-highlight">
        Organizations that integrate AI thoughtfully do not replace their teams;
        they redesign their operational architecture. The outcome is a balanced
        model where automation ensures speed and scale, while human expertise
        ensures judgment and adaptability. This hybrid structure defines modern
        operational maturity.
      </p>

    </div>

  </div>
</section>



{/* ================= LUMINEX ADVANTAGE ================= */}

<section className="executive-section reveal">
  <div className="executive-wrapper">

    <div className="section-header">
      <div className="accent-line"></div>
      <h2 className="section-title">
        The Luminex Tech Advantage in AI Solutions
      </h2>
    </div>

    <div className="editorial-content">

      <p>
        Implementing AI systems requires more than technical deployment.
        It demands architectural thinking, operational awareness, and
        disciplined integration strategy. At Luminex Tech, AI solutions
        are designed as part of a broader digital infrastructure — not
        isolated tools. Every implementation is evaluated against business
        objectives, workflow alignment, scalability requirements, and
        long-term sustainability.
      </p>

      <p>
        Our approach begins with structural analysis. We assess how your
        organization currently communicates, captures leads, manages
        scheduling, routes calls, and processes information. AI is then
        embedded directly into these workflows, ensuring seamless integration
        rather than disruption. The objective is continuity of operations,
        not technological complexity.
      </p>

      <p>
        Customization is foundational to our methodology. AI assistants
        are trained using your actual service data, operational terminology,
        brand voice, and internal processes. This ensures contextual accuracy
        and alignment with your organization’s identity. The system does not
        feel external or generic — it becomes an extension of your enterprise.
      </p>

      <p className="editorial-highlight">
        Most importantly, performance is continuously monitored and refined.
        Optimization is ongoing, not episodic. As your business evolves,
        your AI systems evolve alongside it. This commitment to disciplined
        iteration ensures that automation remains aligned with measurable
        outcomes — efficiency, reliability, client satisfaction, and
        sustainable growth.
      </p>

    </div>

  </div>
</section>

      {/* ================= FOOTER ================= */}

      <footer className="lux-footer">
        <div className="lux-footer-logo">LUMINEX TECH</div>
        <div className="lux-footer-tagline">
          Premium Digital Solutions & AI Integration
        </div>

        <div className="lux-footer-divider"></div>

        <div className="lux-footer-copy">
          © 2026 Luminex Tech. All rights reserved.
        </div>

        <div className="lux-footer-contact">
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