import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check } from "lucide-react";
import { subscribeNewsletter } from "@/lib/server-fns";

export default function NewsletterForm() {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!email.includes("@")) {
      setState("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setState("loading");
    setMessage("");
    try {
      const result = await subscribe({ data: { email } });
      if (result?.ok) {
        setState("success");
        setEmail("");
      } else {
        setState("error");
        setMessage(result?.error || "That did not go through. Please try again.");
      }
    } catch {
      setState("error");
      setMessage("That did not go through. Please try again.");
    }
  };

  if (state === "success") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-brand-line bg-white p-5">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-success/10 text-brand-success">
          <Check className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[14.5px] font-medium text-brand-ink">You are on the list.</p>
          <p className="mt-1 text-[13px] leading-relaxed text-brand-grey">
            New articles will be sent to that address. You can unsubscribe from any email.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-brand-line bg-white p-5" noValidate>
      <label htmlFor="newsletter-email" className="text-[12.5px] font-medium text-brand-ink">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.co.za"
          aria-describedby={state === "error" ? "newsletter-error" : undefined}
          className="w-full rounded-full border border-brand-line bg-white px-4 py-3 text-[14px] text-brand-ink outline-none transition-colors focus:border-brand-ink"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-[13.5px] font-medium text-brand-ink transition-colors hover:bg-brand-ink hover:text-white disabled:opacity-60"
        >
          {state === "loading" ? "Subscribing" : "Subscribe"}
          {state !== "loading" && <ArrowUpRight className="h-4 w-4" />}
        </button>
      </div>
      {state === "error" && (
        <p id="newsletter-error" className="mt-2 text-[12.5px] text-brand-error">
          {message}
        </p>
      )}
      <p className="mt-3 text-[11.5px] leading-relaxed text-brand-grey">
        Your address is stored so new articles can be sent to you. It is not shared with anyone else.
      </p>
    </form>
  );
}