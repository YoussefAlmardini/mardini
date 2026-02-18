"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission (you can integrate with a service like Formspree, SendGrid, etc.)
    try {
      // Replace this with your actual form submission logic
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Form submitted:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-[#7fc8a9] mb-2 font-[family-name:var(--font-rajdhani)] font-medium"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#243832] border border-[#7fc8a9]/20 rounded text-[#d4e7d4] focus:border-[#7fc8a9] focus:outline-none transition-colors font-[family-name:var(--font-rajdhani)]"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[#7fc8a9] mb-2 font-[family-name:var(--font-rajdhani)] font-medium"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#243832] border border-[#7fc8a9]/20 rounded text-[#d4e7d4] focus:border-[#7fc8a9] focus:outline-none transition-colors font-[family-name:var(--font-rajdhani)]"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-[#7fc8a9] mb-2 font-[family-name:var(--font-rajdhani)] font-medium"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#243832] border border-[#7fc8a9]/20 rounded text-[#d4e7d4] focus:border-[#7fc8a9] focus:outline-none transition-colors font-[family-name:var(--font-rajdhani)]"
            placeholder="What's this about?"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-[#7fc8a9] mb-2 font-[family-name:var(--font-rajdhani)] font-medium"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-4 py-3 bg-[#243832] border border-[#7fc8a9]/20 rounded text-[#d4e7d4] focus:border-[#7fc8a9] focus:outline-none transition-colors resize-none font-[family-name:var(--font-rajdhani)]"
            placeholder="Your message..."
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full px-6 py-3 bg-[#7fc8a9] text-[#1a1f1e] font-bold rounded hover:bg-[#9fd4bc] transition-all hover:shadow-[0_0_20px_rgba(127,200,169,0.5)] disabled:opacity-50 disabled:cursor-not-allowed font-[family-name:var(--font-orbitron)]"
        >
          {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
        </button>

        {status === "success" && (
          <div className="p-4 bg-[#7fc8a9]/10 border border-[#7fc8a9] rounded text-[#7fc8a9] font-[family-name:var(--font-rajdhani)]">
            ✓ Message sent successfully! I'll get back to you soon.
          </div>
        )}

        {status === "error" && (
          <div className="p-4 bg-red-500/10 border border-red-500 rounded text-red-500 font-[family-name:var(--font-rajdhani)]">
            ✗ Something went wrong. Please try again or email me directly.
          </div>
        )}
      </form>
    </div>
  );
}

