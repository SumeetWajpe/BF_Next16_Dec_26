import type { Metadata } from "next";

// Kept out of Google: private page
export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return <h1 className="text-2xl font-bold">Your cart is empty</h1>;
}
