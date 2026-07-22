"use client";

import { useState, type FormEvent } from "react";

const services = [
  "Commercial Roofing",
  "Commercial Roof Coatings",
  "Commercial Leak Repairs",
  "Multi-Family Roofing & Siding",
  "Hospital & Healthcare Roofing",
  "Structural Truss & Sag Repairs",
  "Historic Clay Tile Renovation",
  "Other / Not Sure",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <p className="form-success__title">Request received</p>
        <p>
          Thank you. This form is a preview interface — connect an email
          backend when you are ready to receive live submissions. For now,
          call us directly and we will respond promptly.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__grid">
        <label>
          <span>Full name</span>
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          <span>Company / Property</span>
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </label>
        <label>
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
          />
        </label>
        <label className="contact-form__full">
          <span>Service needed</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="contact-form__full">
          <span>Project details</span>
          <textarea
            name="message"
            rows={5}
            required
            placeholder="Property type, location, timeline, and current issues..."
          />
        </label>
      </div>
      <button type="submit" className="btn">
        Submit Request
      </button>
      <p className="contact-form__note">
        Form UI only for now — no messages are sent until a backend is
        connected.
      </p>
    </form>
  );
}
