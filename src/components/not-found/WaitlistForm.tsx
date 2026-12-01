"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;

    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-12 flex w-full max-w-[390px] items-center rounded-full border border-neutral-800 bg-[#161619]/90 p-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.5)] backdrop-blur-md transition-all focus-within:border-neutral-600 sm:mt-14"
    >
      <div className="pl-3.5 pr-2 text-neutral-400">
        <svg
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="4" width="20" height="16" rx="4" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      </div>
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="flex-1 bg-transparent text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none sm:text-sm"
      />
      <button
        type="submit"
        className="inline-flex h-9 items-center justify-center rounded-full bg-white px-5 text-xs font-semibold text-black transition-all hover:bg-neutral-200 active:scale-95"
      >
        {isSubmitted ? "Added! ✓" : "Join Waitlist"}
      </button>
    </form>
  );
}
