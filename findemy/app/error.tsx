"use client";

export default function AppError({ retry }: { retry: () => void }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
      <h2 className="text-xl font-bold text-red-700">Something went wrong !</h2>
      <p>We couldn't load this page , please retry</p>
      <button
        onClick={() => retry()}
        className="mt-4 rounded bg-purple-700 px-4 py-2 font-bold text-white"
      >
        Try Again
      </button>
    </div>
  );
}
