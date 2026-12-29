"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [budget, setBudget] = useState("KES 350,000 / $ 3,000");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-light-surface-container-lowest rounded-lg p-gutter-xl shadow-card border border-light-outline-variant flex flex-col items-start gap-gutter-md">
        <div className="w-11 h-11 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            check_circle
          </span>
        </div>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Thank you, {fullName || "there"} — we&apos;ve received your inquiry.
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Our team at CoreSpan Solutions will review your brief for{" "}
          <span className="font-label text-light-on-surface">
            {company || "your organization"}
          </span>{" "}
          and get back to <span className="font-label text-light-on-surface">{email}</span> within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setCompany("");
            setWebsite("");
            setMessage("");
          }}
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
        >
          <span>Send another message</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest rounded-lg p-gutter-xl shadow-card border border-light-outline-variant flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="full-name" className="font-label text-label-lg text-light-on-surface">
          Full Name <span className="text-light-secondary">*</span>
        </label>
        <input
          id="full-name"
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="email-address" className="font-label text-label-lg text-light-on-surface">
          Email Address <span className="text-light-secondary">*</span>
        </label>
        <input
          id="email-address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="phone-number" className="font-label text-label-lg text-light-on-surface">
          Phone Number <span className="text-light-secondary">*</span>
        </label>
        <input
          id="phone-number"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="company-name" className="font-label text-label-lg text-light-on-surface">
          Name of Company / Organization <span className="text-light-secondary">*</span>
        </label>
        <input
          id="company-name"
          type="text"
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="website-link" className="font-label text-label-lg text-light-on-surface">
          Website Link (if currently available)
        </label>
        <input
          id="website-link"
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="project-budget" className="font-label text-label-lg text-light-on-surface">
          Project Budget
        </label>
        <select
          id="project-budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        >
          <option>KES 350,000 / $ 3,000</option>
          <option>KES 550,000 / $ 4,500</option>
          <option>KES 800,000 / $ 6,000</option>
          <option>More Than KES 1,000,000 / $ 8,000</option>
        </select>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="more-info" className="font-label text-label-lg text-light-on-surface">
          More information <span className="text-light-secondary">*</span>
        </label>
        <textarea
          id="more-info"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-tertiary focus:ring-2 focus:ring-light-tertiary/20"
        />
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
        >
          <span>Submit</span>
        </button>
      </div>
    </form>
  );
}
