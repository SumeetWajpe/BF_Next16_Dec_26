import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

// Step 4: site-wide SEO defaults
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: { default: "Findemy", template: "%s | Findemy" },
  description: "Learn React, Next.js and more with hands-on courses.",
  openGraph: { siteName: "Findemy", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="bg-white border-b">
          <nav className="max-w-5xl mx-auto flex gap-6 p-4">
            <Link href="/" className="font-bold text-purple-700">Findemy</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/cart">Cart</Link>
          </nav>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
