import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/brands";
import { cn } from "@/lib/utils";
import Field from "./Field";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function InquiryForm({
  brand,
  heading = "Start an inquiry",
  lede = "Tell us what you are working on. Your message opens as a draft in your own email app — nothing is stored on this site.",
  interests = [],
  dark = false,
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    org: "",
    interest: interests[0] || "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [mailto, setMailto] = useState("");
  const contactEmail = brand.email || CONTACT_EMAIL;

  const update = (key) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name";
    if (!EMAIL_RE.test(values.email.trim())) next.email = "A valid email is required";
    if (values.message.trim().length < 10) next.message = "Tell us a little more";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = `Inquiry — ${brand.name}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.org ? `Organization: ${values.org}` : null,
      values.interest ? `Interest: ${values.interest}` : null,
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  };

  const inputClass = cn(
    "w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 py-2.5 text-[15px] outline-none transition-colors focus:ring-0",
    dark
      ? "border-white/20 text-white placeholder:text-white/25 focus:border-[color:var(--accent)]"
      : "border-[#0F0F12]/15 text-[#0F0F12] placeholder:text-[#0F0F12]/30 focus:border-[color:var(--accent)]"
  );

  const pillBase =
    "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors";

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <p
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.24em]",
            dark ? "text-white/45" : "text-[#0F0F12]/45"
          )}
        >
          Inquiry
        </p>
        <h2
          className={cn(
            "mt-5 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-light leading-[1.05] tracking-[-0.03em]",
            dark ? "text-white" : "text-[#0F0F12]"
          )}
        >
          {heading}
        </h2>
        <p
          className={cn(
            "mt-5 max-w-sm text-[14.5px] leading-[1.7]",
            dark ? "text-white/55" : "text-[#0F0F12]/55"
          )}
        >
          {lede}
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className={cn(
            "mt-8 inline-block border-b pb-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
            dark
              ? "border-white/25 text-white/60 hover:border-white hover:text-white"
              : "border-[#0F0F12]/20 text-[#0F0F12]/60 hover:border-[#0F0F12] hover:text-[#0F0F12]"
          )}
        >
          {contactEmail}
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7"
        style={{ "--accent": brand.cta }}
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="name" label="Your name" error={errors.name} dark={dark}>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={update("name")}
              placeholder="Full name"
              className={inputClass}
            />
          </Field>
          <Field id="email" label="Email" error={errors.email} dark={dark}>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={update("email")}
              placeholder="you@company.com"
              className={inputClass}
            />
          </Field>
          <Field id="org" label="Organization (optional)" error={errors.org} dark={dark}>
            <input
              id="org"
              name="org"
              value={values.org}
              onChange={update("org")}
              placeholder="Company or agency"
              className={inputClass}
            />
          </Field>
          <Field id="interest" label="Interest" error={errors.interest} dark={dark}>
            <input type="hidden" id="interest" name="interest" value={values.interest} readOnly />
            {interests.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {interests.map((option) => {
                  const selected = values.interest === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setValues((prev) => ({ ...prev, interest: option }))
                      }
                      className={cn(
                        pillBase,
                        selected
                          ? dark
                            ? "border-white bg-white text-[#0F0F12]"
                            : "border-[#0F0F12] bg-[#0F0F12] text-white"
                          : dark
                          ? "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                          : "border-[#0F0F12]/15 text-[#0F0F12]/60 hover:border-[#0F0F12]/40 hover:text-[#0F0F12]"
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            )}
          </Field>
          <div className="sm:col-span-2">
            <Field id="message" label="What are you working on?" error={errors.message} dark={dark}>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={values.message}
                onChange={update("message")}
                placeholder="A few lines about your timeline, scope or question."
                className={cn(inputClass, "resize-none")}
              />
            </Field>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5">
          <button
            type="submit"
            style={{ backgroundColor: brand.cta, color: brand.ctaText }}
            className="group inline-flex items-center gap-2 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
          >
            Send inquiry
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p
            className={cn(
              "font-mono text-[9.5px] uppercase tracking-[0.16em]",
              dark ? "text-white/30" : "text-[#0F0F12]/35"
            )}
          >
            Opens in your email app
          </p>
        </div>

        {mailto && (
          <div
            className={cn(
              "mt-8 border p-5",
              dark ? "border-white/15 bg-white/[0.04]" : "border-[#0F0F12]/10 bg-[#0F0F12]/[0.03]"
            )}
          >
            <p
              className={cn(
                "flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]",
                dark ? "text-white/80" : "text-[#0F0F12]/80"
              )}
            >
              <Check className="h-3.5 w-3.5" /> Draft created
            </p>
            <p
              className={cn(
                "mt-2 text-[13px] leading-relaxed",
                dark ? "text-white/50" : "text-[#0F0F12]/55"
              )}
            >
              Your email app should be open with the message ready to send. If nothing opened, use
              the link below.
            </p>
            <a
              href={mailto}
              className={cn(
                "mt-3 inline-block border-b pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em]",
                dark
                  ? "border-white/30 text-white/70 hover:border-white hover:text-white"
                  : "border-[#0F0F12]/25 text-[#0F0F12]/70 hover:border-[#0F0F12] hover:text-[#0F0F12]"
              )}
            >
              Open email draft
            </a>
          </div>
        )}
      </form>
    </div>
  );
}