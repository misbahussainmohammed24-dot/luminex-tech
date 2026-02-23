"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: any = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    emailjs
      .send(
        "service_kbs60n4",
        "template_l68qftk",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        "w84SQYXU77WR1_Oj-"
      )
      .then(() => {
        setSubmitted(true);
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      })
      .catch(() => {
        alert("Failed to send message. Please try again.");
      });
  };

  return (
    <section
      id="contact"
      style={{
        background: "#050b14",
        padding: "120px 20px",
        color: "#eaf2ff",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* HEADER */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <p style={{ letterSpacing: "3px", opacity: 0.7 }}>GET IN TOUCH</p>
          <h2 style={{ fontSize: "3rem", margin: "16px 0" }}>
            Contact Luminex Tech
          </h2>
          <p
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.7,
              opacity: 0.75,
            }}
          >
            Tell us about your project, goals, or challenges. We’ll respond with
            clarity, strategy, and next steps.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Full Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
          />
          {errors.name && <span style={errorStyle}>{errors.name}</span>}

          <input
            type="email"
            placeholder="Email Address *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle}
          />
          {errors.email && <span style={errorStyle}>{errors.email}</span>}

          <input
            type="text"
            placeholder="Phone / WhatsApp (optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={inputStyle}
          />

          <textarea
            placeholder="Tell us about your project *"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            style={{ ...inputStyle, resize: "none" }}
          />
          {errors.message && (
            <span style={errorStyle}>{errors.message}</span>
          )}

          {submitted && (
            <p style={{ color: "#5cc8ff", fontSize: "0.9rem" }}>
              ✅ Message sent successfully. We’ll get back to you shortly.
            </p>
          )}

          {/* ACTIONS */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {/* SEND MESSAGE */}
            <button
              type="submit"
              style={{
                padding: "14px 30px",
                borderRadius: "10px",
                background: "#5cc8ff",
                color: "#050b14",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
              }}
            >
              Send Message
            </button>

            {/* COMPANY WHATSAPP */}
            <a
              href="https://wa.me/995599371856"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                type="button"
                style={{
                  padding: "14px 30px",
                  borderRadius: "10px",
                  background: "transparent",
                  color: "#5cc8ff",
                  fontWeight: 600,
                  border: "1px solid #5cc8ff",
                  cursor: "pointer",
                }}
              >
                WhatsApp (Company)
              </button>
            </a>

            {/* DIRECTOR WHATSAPP */}
            <a
              href="https://wa.me/15106406741"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                type="button"
                style={{
                  padding: "14px 30px",
                  borderRadius: "10px",
                  background: "transparent",
                  color: "#5cc8ff",
                  fontWeight: 600,
                  border: "1px solid #5cc8ff",
                  cursor: "pointer",
                }}
              >
                WhatsApp (Director)
              </button>
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

/* STYLES */
const inputStyle: React.CSSProperties = {
  padding: "14px 16px",
  borderRadius: "8px",
  border: "1px solid rgba(92,200,255,0.35)",
  background: "rgba(255,255,255,0.02)",
  color: "#eaf2ff",
  fontSize: "0.95rem",
  outline: "none",
};

const errorStyle: React.CSSProperties = {
  color: "#ff6b6b",
  fontSize: "0.8rem",
};