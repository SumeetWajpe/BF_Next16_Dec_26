"use client";

import { useEffect, useState } from "react";
import { setConsent } from "@repo/analytics";

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(localStorage.getItem("analytics-consent") === null);
  }, []);

  if (!show) return null;

  function answer(granted: boolean) {
    setConsent(granted);
    setShow(false);
  }

  return (
    <div className="fixed inset-x-4 bottom-4 flex items-center gap-3 rounded-lg border bg-card p-4 shadow">
      <span className="flex-1">We use analytics to improve Findemy.</span>
      <button onClick={() => answer(true)} className="rounded bg-purple-700 px-4 py-2 font-bold text-white">
        Allow
      </button>
      <button onClick={() => answer(false)} className="rounded border px-4 py-2">
        Decline
      </button>
    </div>
  );
}
