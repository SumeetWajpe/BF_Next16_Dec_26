"use client";

import { useRouter } from "next/navigation";

export default function Backbutton() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }
  return (
    <button
      onClick={handleBack}
      className="text-sm text-gray-500 hover:text-purple-700"
    >
      Go Back
    </button>
  );
}
