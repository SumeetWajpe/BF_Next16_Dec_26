import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center gap-6 border-b border-gray-200 bg-white px-8 py-4">
      <Link href="/" className="text-xl font-bold text-purple-700">
        Findemy
      </Link>
      <Link href="/my-learning">My learning</Link>
    </header>
  );
}
