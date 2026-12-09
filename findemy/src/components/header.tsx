import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { ToggleTheme } from "./toggletheme";

export default function Header() {
  return (
    <nav
      style={{
        padding: "1rem 1.5rem",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      <Link href="/">Home</Link>
      <Link href="/courses">Courses</Link>
      <Link href="/courses/new">Add Course</Link>

      <Link href="/category/development/mobile-dev">Category</Link>
      <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
        <Link
          href="/signin"
          className="rounded border border-purple-700 px-4 py-1.5 text-sm font-bold text-purple-700 hover:bg-purple-50"
        >
          Sign in
        </Link>
        <Link href="/signup" className={buttonVariants()}>
          Sign up
        </Link>
        <ToggleTheme />
      </div>
    </nav>
  );
}

// className =
//   "rounded bg-purple-700 px-4 py-1.5 text-sm font-bold text-white hover:bg-purple-800";
