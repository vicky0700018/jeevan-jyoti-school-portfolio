import { useState } from "react";
import type { FormEvent } from "react";

import { digitsOnly, newId, todayIso } from "@/lib/school/links";
import { useSite } from "@/lib/school/store";

import { Icon } from "./Icon";
import { useToast } from "./Toast";
import { btn } from "./ui";

export const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-primary placeholder:text-muted-foreground/70 hover:border-primary/40 focus-visible:border-secondary aria-[invalid=true]:border-destructive";
export const labelClass = "mb-1.5 block text-sm font-semibold text-primary";

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

export function validateEnquiry(values: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = digitsOnly(values.phone);
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid 10-digit phone number.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 5) errors.message = "Please write a short message.";
  return errors;
}

export function EnquiryForm({ type }: { type: "Admission" | "General" }) {
  const { data, addEnquiry } = useSite();
  const notify = useToast();
  const [values, setValues] = useState({ name: "", phone: "", email: "", grade: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const prefix = type === "Admission" ? "adm" : "gen";

  const set = (key: keyof typeof values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setSent(false);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      notify("error", "Please correct the highlighted fields.");
      return;
    }
    const result = addEnquiry({
      id: newId(),
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      type,
      grade: values.grade,
      message: values.message.trim(),
      status: "New",
      date: todayIso(),
    });
    if (!result.ok) {
      notify("error", result.error);
      return;
    }
    setValues({ name: "", phone: "", email: "", grade: "", message: "" });
    setSent(true);
    notify("success", "Thank you. Your enquiry has been saved.");
  };

  const error = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${prefix}-${key}-error`} className="mt-1.5 text-xs font-semibold text-destructive">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: keyof Errors) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `${prefix}-${key}-error` } : {};

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-name`} className={labelClass}>
            Parent / guardian name <span className="text-destructive">*</span>
          </label>
          <input
            id={`${prefix}-name`}
            className={inputClass}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            autoComplete="name"
            maxLength={80}
            {...aria("name")}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${prefix}-phone`} className={labelClass}>
            Phone number <span className="text-destructive">*</span>
          </label>
          <input
            id={`${prefix}-phone`}
            type="tel"
            inputMode="tel"
            className={inputClass}
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            autoComplete="tel"
            maxLength={16}
            {...aria("phone")}
          />
          {error("phone")}
        </div>
        <div>
          <label htmlFor={`${prefix}-email`} className={labelClass}>
            Email (optional)
          </label>
          <input
            id={`${prefix}-email`}
            type="email"
            className={inputClass}
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            autoComplete="email"
            maxLength={120}
            {...aria("email")}
          />
          {error("email")}
        </div>
        {type === "Admission" ? (
          <div>
            <label htmlFor={`${prefix}-grade`} className={labelClass}>
              Admission sought for
            </label>
            <select
              id={`${prefix}-grade`}
              className={inputClass}
              value={values.grade}
              onChange={(e) => set("grade")(e.target.value)}
            >
              <option value="">Select a class</option>
              {data.grades.map((grade) => (
                <option key={grade.id} value={grade.name}>
                  {grade.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${prefix}-message`} className={labelClass}>
          Message <span className="text-destructive">*</span>
        </label>
        <textarea
          id={`${prefix}-message`}
          rows={4}
          className={inputClass}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          maxLength={1000}
          {...aria("message")}
        />
        {error("message")}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={btn.primary}>
          Send enquiry
          <Icon name="arrowRight" className="h-4 w-4" />
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Demo website: enquiries are saved in this browser only and are not sent to the school yet.
        </p>
      </div>
      {sent ? (
        <p role="status" className="flex items-start gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm font-semibold text-primary">
          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          Enquiry saved. It now appears in the admin dashboard on this browser.
        </p>
      ) : null}
    </form>
  );
}
