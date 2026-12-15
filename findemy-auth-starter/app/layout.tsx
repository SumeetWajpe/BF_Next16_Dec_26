import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Findemy",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Suspense>
          <Header />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
