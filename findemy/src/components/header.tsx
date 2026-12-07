import Link from 'next/link';
import React from 'react'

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
      <Link href="/category/development/mobile-dev">Category</Link>
    </nav>
  );
}
