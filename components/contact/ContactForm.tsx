
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `Project Inquiry: ${service || "General Inquiry"}`;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service || "Not specified"}`,
      "",
      "Project Details:",
      message,
    ].join("\n");

    const mailtoLink = `mailto:providence@kingprovidence.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  }

  const inputStyles =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#0b1428] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#71839d] focus:border-[#83c5ff]/60";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-white">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            className={inputStyles}
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-white">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={inputStyles}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="text-sm font-medium text-white">
          What do you need help with?
        </label>
        <select
          id="service"
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className={inputStyles}
        >
          <option value="">Select a service</option>
          <option value="Website Development">Website Development</option>
          <option value="WordPress & Shopify">WordPress & Shopify</option>
          <option value="E-commerce Solutions">E-commerce Solutions</option>
          <option value="Landing Pages & Funnels">Landing Pages & Funnels</option>
          <option value="Digital Products & Web Applications">
            Digital Products & Web Applications
          </option>
          <option value="Automation & Digital Systems">
            Automation & Digital Systems
          </option>
          <option value="UI/UX Design & Optimization">
            UI/UX Design & Optimization
          </option>
          <option value="Other">Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-white">
          Tell me about your project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Share a little about your idea, goals, or the challenge you're trying to solve..."
          className={`${inputStyles} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#287dd2] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#368fe8] sm:w-auto"
      >
        Send Project Inquiry
        <Send size={16} />
      </button>

      <p className="text-xs leading-6 text-[#8293aa]">
        Submitting opens your email application with your inquiry prepared.
        You can review and send it from there.
      </p>
    </form>
  );
}
