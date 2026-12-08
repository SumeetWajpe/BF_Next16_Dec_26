import Backbutton from "@/src/components/backbutton";
import Link from "next/link";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-gray-50 p-8">
      <Link href="/" className="mb-6 text-2xl font-bold text-purple-400">
        Findemy
      </Link>

      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-4">
          <Backbutton />
        </div>
        {children}
      </div>
    </div>
  );
}
