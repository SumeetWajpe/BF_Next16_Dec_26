import { auth } from "@/auth";
import Link from "next/link";
import { connection } from "next/server";

export default async function Header() {
  await connection();
  const session = await auth();

  return (
    <header className="flex items-center gap-6 border-b border-gray-200 bg-white px-8 py-4">
      <Link href="/" className="text-xl font-bold text-purple-700">
        Findemy
      </Link>
      <Link href="/my-learning">My learning</Link>

      <div className="ml-auto flex items-center gap-4">
        {session ? <span> Hi, {session.user?.name}</span> : null}
      </div>
    </header>
  );
}
