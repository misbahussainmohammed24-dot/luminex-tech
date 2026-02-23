"use client";

import { useEffect } from "react";

export default function WebsiteServicePage() {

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
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="website-wrapper">

      {/* ================= HERO ================= */}

      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
  <source src="/website-hero.mp4" type="video/mp4" />
</video>

        <div className="hero-overlay" />

        <div className="hero-inner reveal">
          <span className="hero-label">WEBSITE DEVELOPMENT</span>

          <h1>
            Digital Presence
            <br />
            That Commands Authority
          </h1>

          <p>
            Your website is often the first impression customers have of your business.
            We ensure it’s an impression of excellence, credibility, and sophistication
            that converts visitors into devoted clients.
          </p>

          <a href="/contact" className="hero-button">
            Start Your Project
          </a>
        </div>
      </section>

      {/* ================= STRATEGIC IMPORTANCE ================= */}

      <section className="section">
        <div className="container reveal">
          <h2>The Strategic Importance of Premium Web Development</h2>

          <p>
            In today's digital economy, your website isn't just an online brochure
            it's your most powerful sales tool, your brand ambassador, and often your only opportunity to make a lasting impression on potential clients.
            A professionally developed website establishes immediate credibility,
            communicates your value proposition with clarity, and guides visitors seamlessly toward becoming customers.
          </p>

          <p>
            The difference between a mediocre website and an exceptional one is measured in conversion rates,
            customer perception, and ultimately, revenue. We build the latter websites that don't just exist online
            but actively work to grow your business every hour of every day.
          </p>
        </div>
      </section>

      {/* ================= WHAT WE DELIVER ================= */}

      <section className="section">
  <div className="container reveal">
    <h2>What Luminex Tech Website Development Delivers</h2>

    <div className="numbered-block">
      <span className="number">01</span>
      <div>
        <h3>Strategic Design Architecture</h3>
        <p>
          We don't start with templates or themes. We begin with your business objectives and design
          custom solutions that reflect your brand's unique value proposition. Every layout decision,
          color choice, and interaction pattern is intentional designed to build trust, communicate
          professionalism, and guide visitors toward conversion.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">02</span>
      <div>
        <h3>Performance-Optimized Engineering</h3>
        <p>
          Speed directly impacts both user experience and search engine rankings. We build websites
          that load in under two seconds, leverage modern performance optimization techniques,
          and deliver lightning fast experiences across all devices.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">03</span>
      <div>
        <h3>Conversion-Focused User Experience</h3>
        <p>
          Beautiful design means nothing without results. We implement proven conversion optimization
          principles strategic call-to-action placement, intuitive navigation, persuasive copywriting
          integration, and friction reduction throughout the user journey.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">04</span>
      <div>
        <h3>Mobile-First Responsive Design</h3>
        <p>
          Over 60% of web traffic comes from mobile devices. We design for mobile first,
          then scale up to larger screens, ensuring flawless experiences regardless of access method.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">05</span>
      <div>
        <h3>Enterprise-Grade Security</h3>
        <p>
          We implement SSL encryption, secure hosting configurations, regular security updates,
          and protection against common vulnerabilities.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">06</span>
      <div>
        <h3>Search Engine Optimization Foundation</h3>
        <p>
          We build SEO best practices into every website from the ground up—clean code structure,
          proper hierarchy, optimized images, and fast performance.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">07</span>
      <div>
        <h3>Content Management Capabilities</h3>
        <p>
          You maintain full control over your content through intuitive content management systems.
        </p>
      </div>
    </div>

    <div className="numbered-block">
      <span className="number">08</span>
      <div>
        <h3>Analytics and Tracking Integration</h3>
        <p>
          We implement comprehensive analytics to track visitor behavior, conversion patterns,
          and business metrics.
        </p>
      </div>
    </div>

  </div>
</section>

      {/* ================= TYPES OF WEBSITES (PREMIUM CARDS) ================= */}

      <section className="section">
        <div className="container reveal">
          <h2>Types of Websites We Build</h2>

          <div className="cards">

            <div className="card">
              <h3>Corporate Websites</h3>
              <p>Professional online presences that establish authority and communicate your company's value proposition with clarity and sophistication.</p>
            </div>

            <div className="card">
              <h3>E-Commerce Platforms</h3>
              <p>Full-featured online stores with secure payment processing, inventory management, and conversion-optimized shopping experiences that drive sales.</p>
            </div>

            <div className="card">
              <h3>Service Business Websites</h3>
              <p>Lead-generation focused websites for consultants, agencies, and professional services that convert visitors into qualified prospects.</p>
            </div>

            <div className="card">
              <h3>Portfolio & Showcase Sites</h3>
              <p>Visually stunning websites that highlight your work, projects, or creative output with maximum impact.</p>
            </div>

            <div className="card">
              <h3>Landing Pages</h3>
              <p>High-conversion single-page sites designed for specific campaigns, product launches, or marketing initiatives.</p>
            </div>

            <div className="card">
              <h3>Custom Web Applications</h3>
              <p>Complex, feature-rich platforms tailored to unique business requirements and operational workflows.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DEVELOPMENT APPROACH ================= */}

      <section className="section">
        <div className="container reveal">
          <h2>Our Development Approach</h2>

          <ul className="arrow-list">
            <li>We begin with comprehensive discovery understanding your business model, target audience, competitive landscape, and specific requirements.</li>
            <li>Next, we create detailed wireframes and design mockups that visualize the final product.</li>
            <li>Development is executed with clean, modern code that follows industry best practices.</li>
            <li>Before launch, we conduct thorough testing across browsers, devices, and usage scenarios.</li>
            <li>After launch, we monitor performance, provide training on content management, and remain available for support and enhancement.</li>
          </ul>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="section">
        <div className="container reveal">
          <h2>Why Choose Luminex Tech for Website Development</h2>

          <ul className="arrow-list">
            <li>Unlike template-based solutions or bargain development services, we build custom solutions that perfectly align with your brand and business objectives.</li>
            <li>We combine technical expertise with business acumen, delivering websites that not only look impressive but generate tangible business results.</li>
            <li>Most importantly, we're committed to your long-term success. A website from Luminex Tech isn't just a one-time deliverable—it's the foundation of a lasting partnership focused on helping your business thrive in the digital landscape.</li>
          </ul>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <div className="footer-inner">
          <h2 className="footer-logo">LUMINEX TECH</h2>
          <p className="footer-tagline">Premium Digital Solutions & AI Integration</p>
          <div className="footer-line" />
          <p className="footer-copy">© 2026 Luminex Tech. All rights reserved.</p>
          <p className="footer-contact">
            luminextech.misba@gmail.com
            <span>|</span>
            +995 599 371 856
            <span>|</span>
            +1 510 640 6741
          </p>
        </div>
      </footer>

    </div>
  );
}