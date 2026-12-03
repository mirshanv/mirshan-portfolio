"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="btn-primary grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1"
    >
      <ArrowUp size={20} />
    </button>
  );
}
