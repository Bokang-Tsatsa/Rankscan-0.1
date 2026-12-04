import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check } from "lucide-react";
import { submitGrowthAssessment } from "@/lib/server-fns";

const industries = [
  "Professional services",
  "Financial services",
  "Hospitality",
  "Ecommerce",
  "Technology",
  "Property",
  "Healthcare",
  "Business to business",
  "Retail",
  "Education",
  "Other",
];

const sizes = ["1 to 10", "11 to 50", "51 to 200", "201 to 500", "More than 500"];

const initial = {
  name: "",
  company: "",
  website: "",
  email: "",
  phone: "",
  industry: "",
  companySize: "",
  goal: "",
  additional: "",
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[14.5px] text-brand-ink outline-none transition-colors placeholder:text-brand-grey/60 focus:border-brand-ink";

export default function ContactForm() {
  const submit = useServerFn(submitGrowthAssessment);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState("");

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (values.company.trim().length < 1) next.company = "Enter your company name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.goal.trim().length < 5) next.goal = "Tell us what you are trying to improve.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const result = await submit({ data: values });
      if (result?.ok) {
        setReference(result.reference || "");
        setStatus("success");
        setValues(initial);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-line bg-white p-7 md:p-9">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-success/10 text-brand-success">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="h3 mt-5">Your request has been received.</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-brand-grey">
          Your details have been saved to the RankScan assessment queue
          {reference ? (
            <>
              {" "}with the reference <strong className="font-bold text-brand-ink">{reference}</strong>
            </>
          ) : null}
          . A reply will follow using the email address or telephone number you supplied.
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-brand-grey">
          If you would prefer to speak sooner, use the WhatsApp link on this page.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-line px-5 py-3 text-[13.5px] font-medium text-brand-ink transition-colors hover:border-brand-ink"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-brand-line bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[12.5px] font-medium text-brand-ink">
            Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={update("name")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-[12px] text-brand-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="text-[12.5px] font-medium text-brand-ink">
            Company <span className="text-brand-orange">*</span>
          </label>
          <input
            id="company"
            name="company"
            value={values.company}
            onChange={update("company")}
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={fieldClass}
            placeholder="Company name"
          />
          {errors.company && (
            <p id="company-error" className="mt-1.5 text-[12px] text-brand-error">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="website" className="text-[12.5px] font-medium text-brand-ink">
            Website
          </label>
          <input
            id="website"
            name="website"
            value={values.website}
            onChange={update("website")}
            autoComplete="url"
            className={fieldClass}
            placeholder="company.co.za"
          />
        </div>

        <div>
          <label htmlFor="email" className="text-[12.5px] font-medium text-brand-ink">
            Email <span className="text-brand-orange">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={update("email")}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            placeholder="you@company.co.za"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-[12px] text-brand-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="text-[12.5px] font-medium text-brand-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update("phone")}
            autoComplete="tel"
            className={fieldClass}
            placeholder="+27"
          />
        </div>

        <div>
          <label htmlFor="industry" className="text-[12.5px] font-medium text-brand-ink">
            Industry
          </label>
          <select id="industry" name="industry" value={values.industry} onChange={update("industry")} className={fieldClass}>
            <option value="">Select an industry</option>
            {industries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="companySize" className="text-[12.5px] font-medium text-brand-ink">
            Company size
          </label>
          <select
            id="companySize"
            name="companySize"
            value={values.companySize}
            onChange={update("companySize")}
            className={fieldClass}
          >
            <option value="">Select a range</option>
            {sizes.map((item) => (
              <option key={item} value={item}>
                {item} people
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="goal" className="text-[12.5px] font-medium text-brand-ink">
            What are you trying to improve? <span className="text-brand-orange">*</span>
          </label>
          <textarea
            id="goal"
            name="goal"
            rows={4}
            value={values.goal}
            onChange={update("goal")}
            aria-invalid={Boolean(errors.goal)}
            aria-describedby={errors.goal ? "goal-error" : undefined}
            className={fieldClass}
            placeholder="The commercial problem you are trying to solve, and what you have already tried."
          />
          {errors.goal && (
            <p id="goal-error" className="mt-1.5 text-[12px] text-brand-error">
              {errors.goal}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="additional" className="text-[12.5px] font-medium text-brand-ink">
            Additional information
          </label>
          <textarea
            id="additional"
            name="additional"
            rows={3}
            value={values.additional}
            onChange={update("additional")}
            className={fieldClass}
            placeholder="Anything else that would help us prepare, such as current platforms or reporting."
          />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-brand-error/8 px-4 py-3 text-[13px] text-brand-error">
          That did not go through. Check the highlighted fields and try again, or use the WhatsApp link on this page.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-[14px] font-medium text-brand-ink transition-colors hover:bg-brand-ink hover:text-white disabled:opacity-60"
        >
          {status === "loading" ? "Sending request" : "Request a Growth Assessment"}
          {status !== "loading" && <ArrowUpRight className="h-4 w-4" />}
        </button>
        <p className="text-[11.5px] leading-relaxed text-brand-grey sm:max-w-[34ch] sm:text-right">
          Your details are used only to respond to this request.
        </p>
      </div>
    </form>
  );
}