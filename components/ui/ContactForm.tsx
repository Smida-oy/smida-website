"use client";

import { useState, FormEvent } from "react";
import Button from "@/components/ui/Button";

type Status = "idle" | "sent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("sent");

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch((err) => {
      console.error("Contact submit failed:", err);
    });
  };

  if (status === "sent") {
    return (
      <div className="text-center py-12">
        <h3 className="text-[24px] font-medium text-black mb-3">
          Thank you for reaching out.
        </h3>
        <p className="text-[16px] text-black/55">We&apos;ll follow up.</p>
      </div>
    );
  }

  const inputClasses =
    "w-full bg-white border border-black/12 rounded-lg px-4 py-3 text-[15px] text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-smida-blue/30 focus:border-smida-blue/40 transition-all";

  return (
    <form onSubmit={handleSubmit} className="max-w-[520px] mx-auto">
      <div className="flex flex-col gap-4 mb-6">
        <input
          type="text"
          placeholder="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClasses}
        />
        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClasses}
        />
        <input
          type="text"
          placeholder="Company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className={inputClasses}
        />
        <textarea
          placeholder="How can we help?"
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputClasses} resize-none`}
        />
      </div>

      <div className="flex justify-center">
        <Button type="submit" variant="primary" size="lg">
          Send message
        </Button>
      </div>
    </form>
  );
}
