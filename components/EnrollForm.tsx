"use client";

import { FormEvent, useState } from "react";
import { PROGRAMS, SITE, whatsappLink } from "@/lib/site";

const REQUIRED = ["parent", "phone", "child", "age"] as const;

export default function EnrollForm() {
  const [invalid, setInvalid] = useState<string[]>([]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const missing = REQUIRED.filter((k) => !get(k));
    setInvalid(missing);
    if (missing.length) {
      (form.elements.namedItem(missing[0]) as HTMLElement | null)?.focus();
      return;
    }

    const lines = [
      `*New Enrollment Enquiry — ${SITE.name}*`,
      "",
      `Parent/Guardian: ${get("parent")}`,
      `Phone: ${get("phone")}`,
      `Child's name: ${get("child")}`,
      `Child's age: ${get("age")}`,
      `Program: ${get("program")}`,
    ];
    if (get("start")) lines.push(`Preferred start date: ${get("start")}`);
    if (get("message")) lines.push("", `Message: ${get("message")}`);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  }

  const cls = (name: string) => (invalid.includes(name) ? "invalid" : undefined);
  const clear = (name: string) => () => setInvalid((list) => list.filter((n) => n !== name));

  return (
    <form className="form reveal" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label>
          Parent / Guardian Name *
          <input type="text" name="parent" required placeholder="e.g. Fatou Jallow" className={cls("parent")} onInput={clear("parent")} />
        </label>
        <label>
          Phone Number *
          <input type="tel" name="phone" required placeholder="+220 ..." className={cls("phone")} onInput={clear("phone")} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Child&apos;s Name *
          <input type="text" name="child" required placeholder="Child's full name" className={cls("child")} onInput={clear("child")} />
        </label>
        <label>
          Child&apos;s Age *
          <input type="text" name="age" required placeholder="e.g. 2 years" className={cls("age")} onInput={clear("age")} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Program
          <select name="program">
            {PROGRAMS.map((p) => (
              <option key={p.title}>{`${p.title} (${p.age})`}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Preferred Start Date
          <input type="date" name="start" />
        </label>
      </div>
      <label>
        Message / Questions
        <textarea name="message" rows={3} placeholder="Anything we should know about your child?" />
      </label>

      {invalid.length > 0 && (
        <p className="form-error" role="alert">
          Please fill in all the required fields (*).
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block">
        Send via WhatsApp
      </button>
      <p className="form-note">
        Prefer to call?{" "}
        {SITE.phones.map((p, i) => (
          <span key={p.dial}>
            {i > 0 && " or "}
            <a href={`tel:${p.dial}`}>{p.display}</a>
          </span>
        ))}
      </p>
    </form>
  );
}
