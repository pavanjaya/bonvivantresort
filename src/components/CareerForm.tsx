"use client";

import { useState } from "react";
import { DEPARTMENTS, HR_EMAIL } from "@/lib/careers";

const FIELD =
  "w-full border-b border-foreground/25 bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-cta";
const LABEL = "text-label uppercase text-muted";

// There is no backend yet: sending opens the applicant's email app with the
// details filled in, and they attach their resume there.
export default function CareerForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    // The subject format HR asked for: position, name, experience.
    const subject = `${value("position")} - ${value("name")} - ${value("experience")} years`;
    const body = [
      `Full name: ${value("name")}`,
      `Contact number: ${value("phone")}`,
      `Email address: ${value("email")}`,
      `Position applied for: ${value("position")}`,
      `Current organisation: ${value("organisation")}`,
      `Total years of experience: ${value("experience")}`,
      `Current location: ${value("location")}`,
      `Notice period: ${value("notice")}`,
      "",
      "My updated resume is attached.",
    ].join("\n");
    window.location.href = `mailto:${HR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label>
          <span className={LABEL}>Full name</span>
          <input name="name" required autoComplete="name" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Contact number</span>
          <input name="phone" type="tel" required autoComplete="tel" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Email address</span>
          <input name="email" type="email" required autoComplete="email" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Position applied for</span>
          <select name="position" required defaultValue="" className={FIELD}>
            <option value="" disabled>
              Choose a position
            </option>
            {DEPARTMENTS.map((department) => (
              <optgroup key={department.title} label={department.title}>
                {department.roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </optgroup>
            ))}
            <option>Trainee or fresher</option>
          </select>
        </label>
        <label>
          <span className={LABEL}>Current organisation</span>
          <input name="organisation" autoComplete="organization" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Total years of experience</span>
          <input
            name="experience"
            type="number"
            min="0"
            max="60"
            step="0.5"
            required
            className={FIELD}
          />
        </label>
        <label>
          <span className={LABEL}>Current location</span>
          <input name="location" required autoComplete="address-level2" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Notice period</span>
          <input name="notice" placeholder="For example, 30 days" className={FIELD} />
        </label>
      </div>

      <div>
        <button
          type="submit"
          className="rounded-full bg-cta px-10 py-4 text-button uppercase text-cta-foreground transition-colors hover:bg-accent"
        >
          Apply by email
        </button>
        <p className="mt-4 text-xs leading-relaxed text-muted" aria-live="polite">
          {sent
            ? `Your email app should now be open. Attach your resume, then press send. If nothing opened, email your resume to ${HR_EMAIL}.`
            : "This opens your email app with your details filled in. Attach your resume there before sending."}
        </p>
      </div>
    </form>
  );
}
